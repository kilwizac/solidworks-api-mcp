import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { currentReplacements, isObsolete } from "../server/obsolete";
import { decodeEntities, helpUrl, joinProse, renderJsonPage, renderPage } from "../server/render";
import { DataStore, SolidWorksTools, resolve_data_root } from "../server/solidworks_mcp_server";
import type { SearchDocument } from "../server/types";

describe("joinProse", () => {
  it("puts links back into their sentences", () => {
    expect(joinProse("To get\nIFace2\n,\nIEdge\nor\nIVertex\nobjects by name, use\nIPartDoc::GetEntityByName\n.")).toBe(
      "To get IFace2, IEdge or IVertex objects by name, use IPartDoc::GetEntityByName.",
    );
    expect(joinProse("the File &gt; Save As dialog")).toBe("the File > Save As dialog");
    expect(joinProse("set to\nswEndConditions_e\n.swEndCondBlind")).toBe("set to swEndConditions_e.swEndCondBlind");
  });

  it("keeps lists and paragraphs apart", () => {
    const list = "Valid for these objects:\nIAnnotation\nIComponent2\nThe others are ignored.";
    expect(joinProse(list)).toBe(list);
    const fields = "The array holds:\ncolor\nlineType\nstartPt[3]";
    expect(joinProse(fields)).toBe(fields);
    expect(joinProse("First sentence.\nsecond, in lowercase")).toBe("First sentence.\nsecond, in lowercase");
  });

  it("removes stray spaces but not the dot of a file extension", () => {
    expect(joinProse("Array ( see Remarks ) of .dll files .")).toBe("Array (see Remarks) of .dll files.");
  });
});

describe("renderPage", () => {
  const page = [
    "---", "type: method", "keywords:", "  - noise", "---", "",
    "# IFoo.Bar", "", "Gets the", "IBar", "object.", "",
    "## Signature", "", "```csharp", "void Bar( ", "   System.String", "Name", ")", "```",
    "## Parameters", "", "- `Name` (System.String): ", "",
    "## Return Value", "", "Unknown.", "",
    "## Remarks", "", "Call", "IFoo::Baz", ".", "",
    "## Examples", "", "- Do It (VBA) (Do_It_Example_VB.htm)", "- IFoo (ms-xhelp:///?id=IFoo)", "",
  ].join("\n");

  it("drops front matter and placeholders, joins sentences and links examples", () => {
    expect(renderPage(page)).toBe(
      [
        "# IFoo.Bar", "", "Gets the IBar object.", "",
        "## Signature", "", "```csharp", "void Bar(System.String Name)", "```", "",
        "## Parameters", "", "- `Name` (System.String)", "",
        "## Remarks", "", "Call IFoo::Baz.", "",
        "## Examples", "",
        "- [Do It (VBA)](https://help.solidworks.com/2025/english/api/sldworksapi/Do_It_Example_VB.htm)", "",
      ].join("\n"),
    );
  });

  it("leaves code alone", () => {
    const code = "# Guide\n\n## Code\n\n```vb\nIf a _\n  .b Then ( c )\n```\n";
    expect(renderPage(code)).toBe(code);
  });

  it("reduces JSON front matter to what the body doesn't say", () => {
    const rendered = renderJsonPage({
      frontmatter: { type: "method", deprecated: true, returns: "void", keywords: ["noise"], since_version: "unknown" },
      title: "IFoo.Bar",
      remarks: "Call\nIFoo::Baz\n.",
    });
    expect(rendered).toEqual({
      type: "method",
      obsolete: true,
      title: "IFoo.Bar",
      return_type: "void",
      remarks: "Call IFoo::Baz.",
    });
  });
});

describe("helpUrl", () => {
  it("builds the address of a page, and none for guides", () => {
    const base = "https://help.solidworks.com/2025/english/api/";
    expect(helpUrl({ id: "ISketch.GetArcs", type: "method", docset: "sldworksapi" })).toBe(
      `${base}sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketch~GetArcs.html`,
    );
    expect(helpUrl({ id: "swSelectType_e", type: "enum", docset: "swconst" })).toBe(
      `${base}swconst/SolidWorks.Interop.swconst~SolidWorks.Interop.swconst.swSelectType_e.html`,
    );
    expect(helpUrl({ id: "Macro Best Practices", type: "pattern", docset: "progguide" })).toBeUndefined();
  });
});

describe("currentReplacements", () => {
  const pages = new Map<string, SearchDocument>(
    Object.entries({
      "IApp.Open": "Obsolete. Superseded by IApp::Open2.",
      "IApp.Open2": "Obsolete. Superseded by IApp::Open3 and SketchManager::Open.",
      "IApp.Open3": "Opens it.",
      "ISketchManager.Open": "Opens a sketch.",
      "IApp.Loop": "Obsolete. Superseded by IApp::Loop2.",
      "IApp.Loop2": "Obsolete. Superseded by IApp::Loop.",
      "IApp.Typo2": "Obsolete. Superseded by IApp::Tpyo3.",
      "IApp.Typo3": "Current.",
      "IApp.Gone": "Obsolete. Not superseded.",
    }).map(([id, summary]) => [id, { id, summary }]),
  );
  const replacements = (id: string) => currentReplacements(pages.get(id)!, (name) => pages.get(name));

  it("follows the chain to pages that are current", () => {
    expect(replacements("IApp.Open")).toEqual(["IApp.Open3", "ISketchManager.Open"]);
  });

  it("survives cycles, dead ends and typos in the documentation", () => {
    expect(replacements("IApp.Loop")).toEqual([]);
    expect(replacements("IApp.Gone")).toEqual([]);
    expect(replacements("IApp.Typo2")).toEqual(["IApp.Typo3"]);
  });

  it("recognizes every way the docs say obsolete", () => {
    expect(isObsolete("Obsolete as of SOLIDWORKS 2014 and later.")).toBe(true);
    expect(isObsolete("Not supported in SOLIDWORKS 2011 and later. Superseded by X.")).toBe(true);
    expect(isObsolete("Gets whether the obsolete format is used.")).toBe(false);
  });
});

const root = resolve_data_root(undefined);

describe.skipIf(!fs.existsSync(root))("pages of the corpus", () => {
  const store = new DataStore(root);
  const tools = new SolidWorksTools(store);

  it("lose no text when joined, and leave no sentence broken at a link", () => {
    const directory = path.join(root, "json", "sldworksapi", "interfaces");
    const damaged: string[] = [];
    for (const name of fs.readdirSync(directory)) {
      for (const file of fs.readdirSync(path.join(directory, name))) {
        const { remarks = "", description } = JSON.parse(fs.readFileSync(path.join(directory, name, file), "utf8"));
        for (const text of [remarks, description] as string[]) {
          const joined = joinProse(text);
          if (joined.replace(/\s/g, "") !== decodeEntities(text).replace(/\s/g, "") || /\n[,.;)]/.test(joined)) {
            damaged.push(`${name}/${file}`);
          }
        }
      }
    }
    expect(damaged).toEqual([]);
  }, 60_000);

  it("tell which member to use instead of an obsolete one", () => {
    const old = tools.lookup_method({ interface: "ISldWorks", member: "OpenDoc" });
    expect(old).toMatchObject({ obsolete: true, superseded_by: ["ISldWorks.OpenDoc6"] });
    expect(tools.lookup_method({ interface: "ISldWorks", member: "OpenDoc6" })).not.toHaveProperty("obsolete");
    expect(tools.page("IModelDoc2")?.content).toContain(
      "- `SelectByID`: use `IModelDocExtension.SelectByID2`",
    );
    const { results } = tools.search_api({ query: "IModelDoc2.SelectByID", limit: 1 }) as {
      results: Array<{ doc: Record<string, unknown> }>;
    };
    expect(results[0]?.doc).toMatchObject({ obsolete: true, superseded_by: ["IModelDocExtension.SelectByID2"] });
  });

  it("carry no front matter", () => {
    for (const id of ["ISketch", "ISketch.GetArcs", "swSelectType_e", "API Getting Started"]) {
      expect(String(tools.get_page({ id }).content)).toMatch(/^# /);
    }
  });

  it.each([
    ["ModelDocExtension", "SelectByID2"],
    ["SldWorks.ModelDocExtension", "selectbyid2"],
    ["SolidWorks.Interop.sldworks.IModelDocExtension", "SelectByID2"],
    ["IModelDocExtension", "IModelDocExtension::SelectByID2"],
  ])("are found by the names used in code: %s, %s", (interfaceName, member) => {
    expect(tools.lookup_method({ interface: interfaceName, member })).toMatchObject({
      interface: "IModelDocExtension",
      member: "SelectByID2",
    });
  });

  it("are found by variants of their id", () => {
    expect(tools.get_page({ id: "ModelDoc2" }).id).toBe("IModelDoc2");
    expect(tools.get_page({ id: "IModelDocExtension::SelectByID2" }).id).toBe("IModelDocExtension.SelectByID2");
    expect(tools.get_enum_values({ enum: "swDocumentTypes" }).enum).toBe("swDocumentTypes_e");
    expect(tools.get_interface_members({ interface: "SldWorks" }).interface).toBe("ISldWorks");
    const { results } = tools.search_api({ query: "select", interface: "ModelDocExtension", limit: 3 });
    expect(results).toHaveLength(3);
  });
});
