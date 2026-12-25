import { describe, expect, it } from "vitest";

import { releaseNumber } from "../server/check";
import { detectLanguage, maskCode } from "../server/source";
import { DataStore } from "../server/store";
import { SolidWorksTools } from "../server/tools";
import { corpusRoot } from "./helpers";

interface Report {
  language: string;
  checked: { members: number; constants: number };
  total: number;
  issues: Array<Record<string, unknown>>;
  unresolved?: Array<{ object: string; members: string[] }>;
  total_unresolved?: number;
  unrecognized?: string[];
}

describe("reading code", () => {
  it("tells the languages apart", () => {
    expect(detectLanguage('Dim swApp As Object\nSub main()\nSet swApp = Application.SldWorks\nEnd Sub')).toBe("vba");
    expect(detectLanguage('Imports SolidWorks.Interop.sldworks\nSub main()\nDim a As Feature = DirectCast(b, Feature)\nEnd Sub')).toBe("vbnet");
    expect(detectLanguage("ModelDoc2 doc = (ModelDoc2)app.ActiveDoc;")).toBe("csharp");
    expect(detectLanguage("CComPtr<IModelDoc2> doc;\ndoc->ClearSelection2(VARIANT_TRUE);")).toBe("cpp");
    expect(detectLanguage("import win32com.client\nmodel = app.ActiveDoc")).toBe("python");
    expect(detectLanguage("Dim a As Object\nPrint #1, a;\n' HRESULT")).toBe("vba");
    expect(detectLanguage("# returns an HRESULT;\nimport os")).toBe("python");
    expect(detectLanguage("sub = model.FirstFeature()\nwhile sub:\n    sub = sub.GetNextFeature()  # None at the end")).toBe("python");
    expect(detectLanguage("Dim swApp As Object: Set swApp = Application.SldWorks")).toBe("vba");
  });

  it("blanks out comments and strings without moving anything", () => {
    const vba = 'a = "x.Foo, ""y""" \' swBogus_e\nb = f(1, _\n  2)';
    const masked = maskCode(vba, "vba");
    expect(masked).toHaveLength(vba.length);
    expect(masked).not.toMatch(/Foo|swBogus|_/);
    expect(maskCode('f(@"C:\\", x); /* g(\n) */', "csharp")).toMatch(/^f\(.{6}, x\);\s+\n\s+$/);
  });
});

it("puts the releases in order", () => {
  const releases = ["1999", "2001 SP3", "2001Plus", "2003", "2024 SP0", "2024 SP1.1", "2024 SP2", "2025"].map(releaseNumber);
  expect(releases).toEqual([...releases].sort((left, right) => Number(left) - Number(right)));
  expect(new Set(releases).size).toBe(8);
  expect(releaseNumber("latest")).toBeUndefined();
});

describe("solidworks_check_code", () => {
  const tools = new SolidWorksTools(new DataStore(corpusRoot));
  const check = (code: string, language?: string) =>
    tools.checkCode({ code, ...(language ? { language } : {}) }) as unknown as Report;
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

  const clean = (code: string, language: string) => expect(found(check(code, language))).toEqual([]);

  it("tells lists and arrays from what is in them", () => {
    clean("List<IFeature> feats = x; feats.Add(y); int c = feats.Count; IFeature[] f = z; int n = f.Length;", "csharp");
    clean("Dictionary<string, IComponent2> d = x; d.Add(1, 2); d.ContainsKey(1);", "csharp");
    clean("Dim arr() As Feature\nDim n As Integer = arr.Length", "vbnet");
    expect(found(check("IFeature[] f = z;\nf[0].GetTypNam();"))).toEqual([[2, "unknown_member", "IFeature.GetTypNam"]]);
  });

  it("keeps variables of the same name in different procedures apart", () => {
    clean("Dim m As ModelDoc2\nSub A()\nDim m As PartDoc\nm.FirstFeature\nEnd Sub\nSub B()\nm.ClearSelection2 True\nEnd Sub", "vba");
    clean("class A { void F(PartDoc d) { d.FirstFeature(); }\nvoid G(ModelDoc2 d) { d.ClearSelection2(true); } }", "csharp");
    const parameters = "Function B(x As Feature) As String\nB = x.GetTypNam\nEnd Function\nSub C(x As Component2)\nd = x.Name2\nEnd Sub";
    expect(found(check(parameters, "vba"))).toEqual([[2, "unknown_member", "IFeature.GetTypNam"]]);
  });

  it("follows nested With blocks and the ?. operator", () => {
    clean('Dim m As ModelDoc2\nWith m\nWith .Extension\n.SelectByID2 "a", "b", 0, 0, 0, False, 0, Nothing, 0\nEnd With\n.ClearSelection2 True\nEnd With', "vba");
    const report = check("IModelDoc2 doc = x;\nvar mgr = doc?.SketchManager;\nmgr.CreateLine(0, 0, 0, 1, 1, 0);\ndoc?.GetTitel();", "csharp");
    expect(found(report)).toEqual([[4, "unknown_member", "IModelDoc2.GetTitel"]]);
  });

  it("leaves names the code defines itself alone", () => {
    clean("Const swMM_PER_M = 1000\nEnum swMode_e\nswMode_A = 1\nEnd Enum\nSub main()\nx = swMM_PER_M\ny = swMode_e.swMode_A\nEnd Sub", "vba");
    clean("swFeat_list = []\nfor swF_x, swG_y in z:\n    print(swFeat_list, swG_y)", "python");
    expect(check("x = swFooBarBaz", "vba")).toMatchObject({ total: 0, unrecognized: ["swFooBarBaz"] });
  });

  it("counts arguments that begin with a bracket, end with a comma or belong to an Else", () => {
    clean("Dim g As SketchManager\ng.CreateCircleByRadius (a + b) / 2, 0, 0, r", "vba");
    clean('Dim m As ModelDoc2\nIf a Then m.ShowNamedView2 "x", 1 Else m.ShowNamedView2 "y", 5\nm.ShowNamedView2 .Name, 1', "vba");
    clean('model = sw.ActiveDoc\nsw = client.Dispatch("SldWorks.Application")\nsw.OpenDoc6("a", 1, 1, "",)', "python");
    clean("ISketchManager g = x; g.CreateLine(Map<int, double>(a), 0, 0, 1, 1, 0);", "csharp");
    expect(found(check('Dim m As ModelDoc2\nm.GetTitle "x"', "vba"))).toEqual([[2, "argument_count", "IModelDoc2.GetTitle"]]);
    expect(check('sw = client.Dispatch("SldWorks.Application")\nsw.OpenDoc6("a", 1)', "python").issues).toMatchObject([
      { kind: "argument_count", message: expect.stringContaining("takes 4 to 6 arguments, not 2") },
    ]);
  });

  it("reads code copied from a web page, with its non-breaking spaces", () => {
    clean("Dim\u00a0m\u00a0As ModelDoc2\n\u00a0\u00a0m.ClearSelection2\u00a0True", "vba");
  });

  it("knows how C# passes arguments and reads properties", () => {
    const open = (errors: string) => `ISldWorks app = x;\napp.OpenDoc6("a", 1, 1, "", ${errors});`;
    clean(open("ref e, ref w"), "csharp");
    expect(check(open("out e, w"), "csharp").issues).toMatchObject([
      { line: 2, kind: "argument_modifier", message: "ISldWorks.OpenDoc6 takes argument 5 with 'ref', 6 with 'ref'." },
    ]);
    expect(check('ISldWorks app = x;\napp.OpenDoc6(ref a, 1, 1, "", ref e, ref w);', "csharp").issues).toMatchObject([
      { kind: "argument_modifier" },
    ]);
    const report = check('IModelDocExtension e = x;\ne.CustomPropertyManager("");\nvar m = e.CustomPropertyManager[""];\nint t = swDocPART;', "csharp");
    expect(found(report)).toEqual([
      [2, "not_a_method", "IModelDocExtension.CustomPropertyManager"],
      [4, "unknown_constant", "swDocPART"],
    ]);
  });

  it("knows which object raises an event", () => {
    const report = check(
      "PartDoc p = x;\np.FileSaveNotify += F;\np.ActiveDocChangeNotify += G;\nvar h = new DPartDocEvents_FileSavNotifyEventHandler(F);",
      "csharp",
    );
    expect(found(report)).toEqual([
      [3, "unknown_member", "IPartDoc.ActiveDocChangeNotify"],
      [4, "unknown_type", "DPartDocEvents_FileSavNotifyEventHandler"],
    ]);
    expect(report.issues[0]?.declared_on).toEqual(["ISldWorks"]);
    expect(report.issues[1]?.suggestions).toContain("DPartDocEvents_FileSaveNotifyEventHandler");
  });

  it("knows what a late-bound object can't be", () => {
    const start = 'sw = client.Dispatch("SldWorks.Application")\nmodel = sw.ActiveDoc\n';
    clean(`${start}model.FeatureByName("x")`, "python");
    expect(found(check(`${start}model.GetArea()\nsw.GetArea()`, "python"))).toEqual([
      [3, "unknown_member", "IModelDoc2.GetArea"],
      [4, "unknown_member", "ISldWorks.GetArea"],
    ]);
  });

  it("doesn't recommend what the release doesn't have", () => {
    const code = 'Dim e As ModelDocExtension\ne.SaveAs "a", 0, 1, Nothing, x, w';
    expect(tools.checkCode({ code, version: "2015" }).issues).toEqual([]);
    expect(tools.checkCode({ code, version: "2024" }).issues).toMatchObject([
      { kind: "obsolete", use: ["IModelDocExtension.SaveAs3"] },
    ]);
  });

  it("leaves smart pointers and .NET classes alone", () => {
    clean("CComPtr<IModelDoc2> d;\nd.Attach(x);\nd.CopyTo(&y);", "cpp");
    clean('var app = Activator.CreateInstance(Type.GetTypeFromProgID("SldWorks.Application")) as SldWorks;', "csharp");
  });

  it("leaves the members of forms, lists and every .NET object alone", () => {
    const form = check('ComboBox1.AddItem "A"\nxlSheet.PrintOut\ngrid.DeleteRow 1', "vba");
    expect(form.issues).toEqual([]);
    expect(found(check("doc.FeatureCut3 1\nPart.FeatureManager.AddSMNormalCut", "vba"))).toEqual([
      [1, "obsolete", "FeatureCut3"],
      [2, "obsolete", "AddSMNormalCut"],
    ]);
    const linq = check(
      "IAssemblyDoc asm = x;\nvar comps = asm.GetComponents(true) as object[];\n" +
        "comps.OrderBy(c => c).ToList(); comps.FirstOrDefault(); comps.Contains(null);\nIFeature f = y; f.GetType();",
    );
    expect(linq.issues).toEqual([]);
  });

  it("ends a statement where its brackets do", () => {
    const report = check(
      'using (var log = new StreamWriter("a.txt")) {\n' +
        '  var app = Activator.CreateInstance(Type.GetTypeFromProgID("SldWorks.Application")) as ISldWorks;\n' +
        '  log.WriteLine("x");\n  app.WriteLine("x");\n}',
    );
    expect(found(report)).toEqual([[4, "unknown_member", "ISldWorks.WriteLine"]]);
    expect(found(check("Dim swModel As ModelDoc2\nWith swModel : .ClearSelection2 True : .GetTitel : End With"))).toEqual([
      [2, "unknown_member", "IModelDoc2.GetTitel"],
    ]);
  });

  it("knows loop variables, parameters and classes as the code's own", () => {
    const vba = "Sub P(swTOP_COMP, ByVal swMAX_DEPTH)\nFor Each swCOMP_X In vComps\nq = swCOMP_X\nNext\nx = swTOP_COMP\ny = swMAX_DEPTH\nEnd Sub";
    expect(check(vba, "vba").issues).toEqual([]);
    expect(check("class Body { public void Reset() {} }\nBody b = x;\nb.Reset();").issues).toEqual([]);
    expect(check('IModelDoc2 m = x;\nvar s = """\n  m.Nope();\n  """;\nm.ClearSelection2(true);').issues).toEqual([]);
  });

  it("reads the smart pointers and accessors that #import makes", () => {
    const report = check("IModelDoc2Ptr m;\nm->GetExtension();\nm->GetSketchManager();\nm->PutVisible(VARIANT_TRUE);\nm->GetNoSuchThing();");
    expect(report.language).toBe("cpp");
    expect(found(report)).toEqual([[5, "unknown_member", "IModelDoc2.GetNoSuchThing"]]);
  });

  it("cuts its lists short, but tells how much it found", () => {
    const lines = (count: number, line: (index: number) => string) => Array.from({ length: count }, (_, index) => line(index)).join("\n");
    const unresolved = check(lines(30, (index) => `thing${index}.GetTitle();`), "csharp");
    expect(unresolved.unresolved).toHaveLength(20);
    expect(unresolved.total_unresolved).toBe(30);
    const constants = check(lines(120, (index) => `x = swFoo_Bar${index}`), "vba");
    expect(constants.issues).toHaveLength(100);
    expect(constants.total).toBe(120);
    expect(check(lines(30, (index) => `x = swZzz${index}`), "vba").unrecognized).toHaveLength(20);
  });

  it("knows Rem comments, and the accessors C# makes for properties with arguments", () => {
    clean("Dim f As Feature\nRem f.NoSuchMember\nx = 1", "vba");
    clean('IModelDoc2 d = x;\nd.set_SummaryInfo(1, "a");\nstring s = d.get_SummaryInfo(1);', "csharp");
  });

  it.each([
    ["unknown constants", Array.from({ length: 11_000 }, (_, index) => `x = swFoo_Bar${index}`).join("\n"), "vba"],
    ["empty lines", `${"\n".repeat(199_990)}x`, undefined],
    ["open brackets", "m.f(".repeat(50_000), "csharp"],
    ["long chains", "a.".repeat(100_000), "csharp"],
  ])("isn't held up by %s", { timeout: 60_000 }, (_name, code, language) => {
    const start = performance.now();
    check(code, language);
    expect(performance.now() - start).toBeLessThan(20_000);
  });
});
