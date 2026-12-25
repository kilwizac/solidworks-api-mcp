import { describe, expect, it } from "vitest";

import { describeExamples, exampleUrl, helpUrl, renderJsonPage, renderPage, splitSections } from "../server/render";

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

describe("describeExamples", () => {
  const examples = [{ title: "Do It (VBA)", href: "Do It_Example_VB.htm" }, { title: "IFoo", href: "ms-xhelp:///?id=IFoo" }];

  it("links to example pages in the folder of the docset, and to nothing else", () => {
    expect(describeExamples({ frontmatter: { docset: "swdimxpert" }, examples }, "2026")).toEqual([
      { title: "Do It (VBA)", url: "https://help.solidworks.com/2026/english/api/swdimxpertapi/Do%20It_Example_VB.htm" },
    ]);
    expect(describeExamples({}, "2026")).toEqual([]);
  });

  it("takes the API reference for the docset unless told otherwise", () => {
    expect(exampleUrl("A_Example_VB.htm", "2025")).toBe("https://help.solidworks.com/2025/english/api/sldworksapi/A_Example_VB.htm");
  });
});
