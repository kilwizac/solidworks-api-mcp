import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { currentReplacements, isObsolete } from "../server/obsolete";
import { helpUrl, renderJsonPage, renderPage, splitSections } from "../server/render";
import { DataStore, SolidWorksTools, resolve_data_root } from "../server/solidworks_mcp_server";
import type { SearchDocument } from "../server/types";

describe("renderPage", () => {
  it("drops the front matter and leaves the rest alone", () => {
    const body = "# Guide\n\n## Code\n\n```vb\nIf a _\n  .b Then ( c )\n```\n";
    expect(renderPage(`---\ntype: pattern\ntitle: Guide\n---\n\n${body}`)).toBe(body);
    expect(renderPage(`---\r\ntype: pattern\r\n---\r\n\r\n${body.replaceAll("\n", "\r\n")}`)).toBe(body);
  });

  it("splits pages at their headings, not at comments in code", () => {
    const { intro, sections } = splitSections("# Foo\n\nText.\n\n## Remarks\n\n```\n## not a heading\n```\n\n## See Also\n\n- `IBar`\n");
    expect(intro).toBe("# Foo\n\nText.");
    expect([...sections]).toEqual([
      ["Remarks", "```\n## not a heading\n```"],
      ["See Also", "- `IBar`"],
    ]);
  });

  it("reduces JSON front matter to what the body doesn't say", () => {
    const rendered = renderJsonPage(
      {
        frontmatter: { type: "method", deprecated: true, returns: "void", docset: "sldworksapi", since_version: "unknown" },
        title: "IFoo.Bar",
        examples: [{ title: "Do It (VBA)", href: "Do_It_Example_VB.htm" }, { title: "IFoo", href: "ms-xhelp:///?id=IFoo" }],
      },
      "2026",
    );
    expect(rendered).toEqual({
      type: "method",
      obsolete: true,
      title: "IFoo.Bar",
      return_type: "void",
      examples: [
        { title: "Do It (VBA)", url: "https://help.solidworks.com/2026/english/api/sldworksapi/Do_It_Example_VB.htm" },
      ],
    });
  });
});

describe("helpUrl", () => {
  it("builds the address of a page in its release", () => {
    const base = "https://help.solidworks.com/2026/english/api/";
    const url = (doc: Record<string, unknown>) => helpUrl(doc, "2026");
    expect(url({ id: "ISketch.GetArcs", type: "method", docset: "sldworksapi" })).toBe(
      `${base}sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketch~GetArcs.html`,
    );
    expect(url({ id: "swSelectType_e", type: "enum", docset: "swconst" })).toBe(
      `${base}swconst/SolidWorks.Interop.swconst~SolidWorks.Interop.swconst.swSelectType_e.html`,
    );
    expect(url({ id: "ISwAddin", type: "interface", docset: "swpublished" })).toBe(
      `${base}swpublishedapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.ISwAddin.html`,
    );
    expect(url({ id: "Units", type: "pattern", page: "2026/english/api/sldworksapiprogguide/Overview/Units.htm" })).toBe(
      `${base}sldworksapiprogguide/Overview/Units.htm`,
    );
    expect(url({ id: "My Notes", type: "pattern", docset: "progguide" })).toBeUndefined();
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

  it("have no sentence broken at a link and no leftover markup", () => {
    const damaged: string[] = [];
    for (const docset of ["sldworksapi", "swpublished"]) {
      const directory = path.join(root, "json", docset, "interfaces");
      for (const name of fs.readdirSync(directory)) {
        for (const file of fs.readdirSync(path.join(directory, name))) {
          const { remarks = "", description } = JSON.parse(fs.readFileSync(path.join(directory, name, file), "utf8"));
          const text = `${description}\n\n${remarks}`.replace(/```[\s\S]*?```/g, "");
          if (/[^.]\n[,;)]|\w [,;](?:\s|$)|&(?:nbsp|amp|lt|gt|quot);|<\/|ms-xhelp|Copy Code/.test(text)) {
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
    for (const id of ["ISketch", "ISketch.GetArcs", "swSelectType_e", "Units"]) {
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
