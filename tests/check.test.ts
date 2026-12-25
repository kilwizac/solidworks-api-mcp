import fs from "node:fs";

import { describe, expect, it } from "vitest";

import { detectLanguage, maskCode } from "../server/check";
import { DataStore, SolidWorksTools, resolve_data_root } from "../server/solidworks_mcp_server";

interface Report {
  language: string;
  checked: { members: number; constants: number };
  total: number;
  issues: Array<Record<string, unknown>>;
  unresolved?: Array<{ object: string; members: string[] }>;
}

describe("reading code", () => {
  it("tells the languages apart", () => {
    expect(detectLanguage('Dim swApp As Object\nSub main()\nSet swApp = Application.SldWorks\nEnd Sub')).toBe("vba");
    expect(detectLanguage('Imports SolidWorks.Interop.sldworks\nSub main()\nDim a As Feature = DirectCast(b, Feature)\nEnd Sub')).toBe("vbnet");
    expect(detectLanguage("ModelDoc2 doc = (ModelDoc2)app.ActiveDoc;")).toBe("csharp");
    expect(detectLanguage("CComPtr<IModelDoc2> doc;\ndoc->ClearSelection2(VARIANT_TRUE);")).toBe("cpp");
    expect(detectLanguage("import win32com.client\nmodel = app.ActiveDoc")).toBe("python");
  });

  it("blanks out comments and strings without moving anything", () => {
    const vba = 'a = "x.Foo, ""y""" \' swBogus_e\nb = f(1, _\n  2)';
    const masked = maskCode(vba, "vba");
    expect(masked).toHaveLength(vba.length);
    expect(masked).not.toMatch(/Foo|swBogus|_/);
    expect(maskCode('f(@"C:\\", x); /* g(\n) */', "csharp")).toMatch(/^f\(.{6}, x\);\s+\n\s+$/);
  });
});

const root = resolve_data_root(undefined);

describe.skipIf(!fs.existsSync(root))("solidworks_check_code", () => {
  const tools = new SolidWorksTools(new DataStore(root));
  const check = (code: string, language?: string) =>
    tools.check_code({ code, ...(language ? { language } : {}) }) as unknown as Report;
  const found = (report: Report) => report.issues.map(({ line, kind, symbol }) => [line, kind, symbol]);

  it("has nothing to say about a correct macro", () => {
    const report = check(`
Dim swApp As SldWorks.SldWorks
Sub main()
    Dim swModel As SldWorks.ModelDoc2
    Dim swFeat As SldWorks.Feature
    Dim swSelMgr As SldWorks.SelectionMgr
    Dim vFaces As Variant, i As Long, status As Boolean
    Set swApp = Application.SldWorks
    Set swModel = swApp.ActiveDoc
    If swModel Is Nothing Then Exit Sub
    If swModel.GetType <> swDocPART And swModel.GetType() <> swDocumentTypes_e.swDocASSEMBLY Then Exit Sub
    status = swModel.Extension.SelectByID2("Front, Plane", "PLANE", 0, 0, 0, False, _
        0, Nothing, swSelectOption_e.swSelectOptionDefault)
    With swModel
        .ClearSelection2 True
        Set swSelMgr = .SelectionManager
    End With
    Set swFeat = swModel.FirstFeature
    Do While Not swFeat Is Nothing
        Debug.Print swFeat.Name & ": " & swFeat.GetTypeName2
        vFaces = swFeat.GetFaces
        If Not IsEmpty(vFaces) Then
            For i = 0 To UBound(vFaces)
                Debug.Print vFaces(i).GetArea * 1000000#
            Next
        End If
        Set swFeat = swFeat.GetNextFeature
    Loop
    swApp.SendMsgToUser2 "Done", swMbInformation, swMbOk
End Sub`);
    expect(report.issues).toEqual([]);
    expect(report.language).toBe("vba");
    expect(report.checked.members).toBeGreaterThan(12);
    expect(report).not.toHaveProperty("unresolved");
  });

  it("finds unknown members, on typed and late-bound objects alike", () => {
    const report = check(`Dim swModel As ModelDoc2
Dim swFeat As Object
Set swModel = swApp.ActiveDoc
Set swFeat = swModel.FirstFeature
swFeat.GetTypName
With swModel
  .Extension.SelectByIDx "a"
End With`);
    expect(found(report)).toEqual([
      [5, "unknown_member", "IFeature.GetTypName"],
      [7, "unknown_member", "IModelDocExtension.SelectByIDx"],
    ]);
    expect(report.issues[0]?.suggestions).toContain("GetTypeName");
  });

  it("names the interface that does declare a member", () => {
    const report = check("((IPartDoc)doc).GetTitle();", "csharp");
    expect(report.issues).toEqual([expect.objectContaining({ kind: "unknown_member", symbol: "IPartDoc.GetTitle" })]);
    expect((report.issues[0]?.declared_on as string[])[0]).toBe("IModelDoc2");
  });

  it("reports obsolete calls with what to use now", () => {
    const report = check("ModelDoc2 doc = null;\ndoc.SelectByID(\"a\", \"b\", 0, 0, 0);\nunknown.InsertBendTableOld();", "csharp");
    expect(report.issues[0]).toMatchObject({ line: 2, kind: "obsolete", use: ["IModelDocExtension.SelectByID2"] });
  });

  it("counts arguments", () => {
    const vba = `Dim swExt As ModelDocExtension
b = swExt.SelectByID2("a", "PLANE", 0, 0, 0, _
  False, 0, Nothing)
swExt.SelectByID2 "a", "PLANE", 0, 0, f(0, 1), False, 0, Nothing, 0`;
    expect(found(check(vba))).toEqual([[2, "argument_count", "IModelDocExtension.SelectByID2"]]);
    const csharp = "ISketchManager mgr = x;\nmgr.CreateLine(0, 0, 0, 1, 1);\nmgr.CreateLine(0, 0, 0, 1, 1, 0);";
    expect(check(csharp).issues[0]).toMatchObject({ line: 2, message: expect.stringContaining("takes 6 arguments, not 5") });
    // Python may leave out arguments that only return something; C++ adds one for the result.
    expect(check('app = client.Dispatch("SldWorks.Application")\napp.OpenDoc6("a", 1, 1, "")', "python").issues).toEqual([]);
    expect(check("CComPtr<ISketchManager> mgr;\nmgr->CreateLine(0, 0, 0, 1, 1, 0, &line);").issues).toEqual([]);
  });

  it("checks constants, but takes undeclared names for variables", () => {
    const report = check(`x = swDocPARTT
y = swSelectType_e.swDocPART
z = swNoSuchThing_e.swFoo
Call Process(swFeat, swSelFACES)`, "vba");
    expect(found(report)).toEqual([
      [1, "unknown_constant", "swDocPARTT"],
      [2, "unknown_constant", "swSelectType_e.swDocPART"],
      [3, "unknown_constant", "swNoSuchThing_e"],
    ]);
    expect(report.issues[1]?.use).toEqual(["swDocumentTypes_e.swDocPART"]);
  });

  it("minds capitals only where the language does", () => {
    expect(found(check("IFeature f = x;\nf.getNextFeature();"))).toEqual([[2, "case", "IFeature.getNextFeature"]]);
    expect(check("Dim f As Feature\nSet f = f.getnextfeature").issues).toEqual([]);
  });

  it("leaves events, .NET members and foreign objects alone", () => {
    const report = check(`SldWorks app = x;
app.ActiveDocChangeNotify += OnChange;
app.ToString();
StringBuilder text = new StringBuilder();
text.GetTitle();
object[] faces = (object[])feature.GetFaces();
int n = faces.Length;`);
    expect(report.issues).toEqual([]);
    expect(report.unresolved).toEqual([{ object: "feature", members: ["GetFaces"] }]);
  });

  it("reports SOLIDWORKS types that don't exist", () => {
    const report = check("Dim f As SldWorks.Featur\nDim g As Scripting.FileSystemObject");
    expect(report.issues).toEqual([
      expect.objectContaining({ line: 1, kind: "unknown_type", suggestions: expect.arrayContaining(["IFeature"]) }),
    ]);
  });

  it("rejects blank and oversized code", () => {
    expect(tools.check_code({ code: " " }).error).toBe("Invalid arguments");
    expect(tools.check_code({ code: "x".repeat(200_001) }).error).toBe("Invalid arguments");
  });
});
