import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterAll, describe, expect, it } from "vitest";

import { buildEnumMembers, buildExamples, buildGuides, buildUsages, interfacePages } from "../scripts/build_derived_indexes";
import { describeFromTable, readEnumEntry } from "../scripts/convert/enums";
import { parse, toMarkdown } from "../scripts/convert/prose";
import { idFromHref, parseAvailability, readReferenceTopic } from "../scripts/convert/topic";
import { CorpusWriter } from "../scripts/convert_help";
import { normalizeLink } from "../scripts/fetch_help";
import { DataStore, SolidWorksTools } from "../server/solidworks_mcp_server";

const markdown = (html: string): string => {
  const $ = parse(`<body>${html}</body>`);
  return toMarkdown($, $("body").get(0)?.children ?? []);
};

describe("toMarkdown", () => {
  it("keeps links inside their sentences", () => {
    expect(markdown('To get <a href="a.html">IFace2</a>, <a href="b.html">IEdge</a> or\n <a>IVertex</a> , call it .')).toBe(
      "To get IFace2, IEdge or IVertex, call it.",
    );
    expect(markdown("Files of type&nbsp;<b>.dll</b> ( see <i>Remarks</i> )")).toBe("Files of type .dll (see Remarks)");
  });

  it("converts nested lists, joined to the line that introduces them", () => {
    expect(markdown("<p>Use:</p><ul><li>one<ul><li>inner</li></ul></li><li><p>two</p><p>more</p></li></ul><p>Then stop.</p>")).toBe(
      "Use:\n- one\n  - inner\n- two\n  more\n\nThen stop.",
    );
    expect(markdown("<ol start='3'><li>c</li><li>d</li></ol>")).toBe("3. c\n4. d");
  });

  it("numbers the steps of a list only", () => {
    expect(markdown("<ol><li>a</li><p>note</p><li>b</li><ul><li>x</li></ul><li value='7'>c</li></ol>")).toBe(
      "1. a\n  note\n2. b\n  - x\n7. c",
    );
    expect(markdown("<p>Kinds:</p><li>one</li><li>two</li><p>End.</p>")).toBe("Kinds:\n\n- one\n- two\n\nEnd.");
  });

  it("repeats a cell in the rows it spans", () => {
    const rows = "<tr><td rowspan='2'>A</td><td>1</td></tr><tr><td>2</td></tr><tr><td>B</td><td>3</td></tr>";
    expect(markdown(`<table><tr><th>Name</th><th>Value</th></tr>${rows}</table>`)).toBe(
      "| Name | Value |\n|---|---|\n| A | 1 |\n| A | 2 |\n| B | 3 |",
    );
  });

  it("converts tables, and unwraps the ones that are only layout", () => {
    expect(markdown("<table><tr><th>If</th><th>Then</th></tr><tr><td>a|b</td><td>x<br>y</td></tr><tr><td colspan='2'>all</td></tr></table>")).toBe(
      "| If | Then |\n|---|---|\n| a\\|b | x; y |\n| all |  |",
    );
    expect(markdown("<table><tr><td>Only text</td></tr></table>")).toBe("Only text");
  });

  it("keeps code as it is", () => {
    expect(markdown("<p>Like this:</p><pre>If a Then\n  b ( c )\nEnd If</pre>")).toBe(
      "Like this:\n\n```\nIf a Then\n  b ( c )\nEnd If\n```",
    );
  });

  it("keeps XML that is shown as text", () => {
    expect(markdown("<p>&lt;?xml version='1.0'?&gt;<br>&lt;List/&gt;</p>")).toBe("```\n<?xml version='1.0'?>\n<List/>\n```");
  });

  it("understands the authoring tool's own markup", () => {
    expect(markdown('Rotates by 90<symbol name="Degree"> about y.')).toBe("Rotates by 90° about y.");
    expect(markdown("sa[3 + sa[3&cd; = count")).toBe("sa[3 + sa[3]] = count");
    expect(markdown("Feature<sup>2</sup>")).toBe("Feature^2");
  });
});

describe("readReferenceTopic", () => {
  const read = (rest: string, vb = "") =>
    readReferenceTopic(
      page(
        "ReadOnly Property (IFoo)",
        "Gets it.",
        syntax("System.uint ReadOnly {get; set;}", `<div id="Syntax_VB"><pre>${vb}</pre></div>`) + rest,
      ),
    );

  it("doesn't take a property's name for its access", () => {
    expect(read("", "Property ReadOnly As System.Integer").isReadOnly).toBe(false);
    expect(read("", "ReadOnly Property ReadOnly As System.Integer").isReadOnly).toBe(true);
  });

  it("keeps notes among the examples, and links to code instead of copying it", () => {
    expect(read(section("exampleSection", "Example", "Call this method only in a drawing."))).toMatchObject({
      exampleNotes: "Call this method only in a drawing.",
      hasInlineExample: false,
    });
    expect(read(section("exampleSection", "Example", "<pre>Dim a As Object</pre>"))).toMatchObject({
      exampleNotes: "",
      hasInlineExample: true,
    });
  });

  it("reads requirements and accessors that aren't links", () => {
    const topic = read(
      section("requirementsSection", "Requirements", "Needs a license.") +
        section("accessorsSection", "Accessors", "IBar::GetFoo"),
    );
    expect(topic.remarks).toBe("Needs a license.");
    expect(topic.accessors).toEqual([["IBar.GetFoo"]]);
  });
});

describe("parseAvailability", () => {
  it.each([
    ["SOLIDWORKS 2024 SP01, Revision Number 32.1", "2024 SP1"],
    ["SoldiWorks 2005 FCS, Revision Number 13.0", "2005 SP0"],
    ["SOLIDWORKS 2001Plus FCS, Revision Number 10.0", "2001Plus SP0"],
    ["SOLIDWORKS 2020 SP3.1, Revision Number 28.3.1", "2020 SP3.1"],
    ["SOLIDWORKS 99, datecode 1999207", "1999"],
    ["SOLIDWORKS 2105 FCS, Revision Number 23.0", "2015 SP0"],
    ["SOLIDWORKS SP3, Revision Number 16.3", "2008 SP3"],
    ["Not implemented", ""],
  ])("reads %s", (text, expected) => {
    expect(parseAvailability(text)).toBe(expected);
  });
});

describe("links", () => {
  it("name the page they lead to", () => {
    const page = "SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFoo";
    expect(idFromHref(`${page}~Bar.html#x`)).toBe("IFoo.Bar");
    expect(idFromHref(`../sldworksapi/${page}.html`)).toBe("IFoo");
    expect(idFromHref(`${page}_members.html`)).toBeUndefined();
    expect(idFromHref("Create_Cylinder_Example_VB.htm")).toBeUndefined();
  });

  it("are resolved within the help site only", () => {
    expect(normalizeLink("sldworksapi", "../swconst/a.html#b")).toBe("swconst/a.html");
    expect(normalizeLink("sldworksapi", "https://example.com/a.html")).toBeUndefined();
  });
});

describe("readEnumEntry", () => {
  const read = (text: string, enumName = "swAny_e", member = "swAny") => readEnumEntry(enumName, member, text);

  it("reads decimal and hexadecimal numbers", () => {
    expect(read("1 = Family member")).toMatchObject({ value: "1", description: "Family member" });
    expect(read("-1; None")).toMatchObject({ value: "-1", description: "None" });
    expect(read("0x2000; Opens it")).toMatchObject({ value: "8192", description: "Opens it" });
    expect(read("0x1004 or 4100 = Bitmask")).toMatchObject({ value: "4100", description: "Bitmask" });
  });

  it("trusts the hexadecimal number where the two disagree", () => {
    expect(read("10 or 0x10")).toMatchObject({ value: "16", description: "" });
  });

  it("doesn't take text for a number", () => {
    expect(read("3D contact")).toMatchObject({ value: "", description: "3D contact" });
    expect(read("Not used.")).toMatchObject({ value: "", description: "Not used." });
  });

  it("corrects published numbers that differ from the type library", () => {
    const fixed = read("1", "swHemPositionTypes_e", "swHemPositionTypeInside");
    expect(fixed.value).toBe("0");
    expect(fixed.description).toContain("The help page says 1");
  });

  it("takes descriptions from the table in the remarks", () => {
    const remarks = "| swAny_e | SelectByID2; string |\n|---|---|\n| swFace | \"FACE\" |";
    const entries = [
      { member: "swFace", value: "2", description: "See Remarks" },
      { member: "swEdge", value: "1", description: "An edge" },
    ];
    expect(describeFromTable(entries, remarks)).toEqual([
      { member: "swFace", value: "2", description: 'SelectByID2 string: "FACE"' },
      { member: "swEdge", value: "1", description: "An edge" },
    ]);
  });
});

/** Pages in the shape the help site serves, with made-up content. */
const reference = (assembly: string, id: string): string =>
  `SolidWorks.Interop.${assembly}~SolidWorks.Interop.${assembly}.${id.replace(".", "~")}.html`;
const link = (assembly: string, id: string): string => `<a href="${reference(assembly, id)}">${id}</a>`;
const section = (id: string, heading: string, body: string): string => `<h1>${heading}</h1><div id="${id}">${body}</div>`;
const syntax = (code: string, rest = ""): string =>
  `<h1>.NET Syntax</h1><div id="syntaxSection"><div id="Syntax_CS"><pre>${code}</pre></div>${rest}</div>`;
const page = (title: string, description: string, rest: string): { title: string; html: string } => ({
  title,
  html: `<div id="pagetitle">${title}</div><div id="mainbody">${description}${rest}</div>`,
});

const PAGES: Record<string, { title: string; html: string }> = {
  [`sldworksapi/${reference("sldworks", "IFoo")}`]: page(
    "IFoo Interface",
    "Represents a foo.",
    section("remarksSection", "Remarks", "A foo is a foo.") +
      section("accessorsSection", "Accessors", link("sldworks", "IApp.getfoo")),
  ),
  [`sldworksapi/${reference("sldworks", "IApp")}`]: page("IApp Interface", "The application.", ""),
  [`sldworksapi/${reference("sldworks", "IApp.GetFoo")}`]: page(
    "GetFoo Method (IApp)",
    `Gets an ${link("sldworks", "IFoo")}.`,
    syntax(
      "System.object GetFoo( \n   System.string <i>Name</i>,\n   System.int <i>Kind</i>\n)",
      "<h4>Parameters</h4><dl><dt><i>Name</i></dt><dd>Its name</dd><dt>Kind</dt>" +
        `<dd>As defined in ${link("swconst", "swKind_e")}</dd></dl><h4>Return Value</h4>Foo or Nothing`,
    ) +
      section("exampleSection", "Example", '<a href="Get_Foo_Example_VB.htm">Get Foo (VBA)</a>') +
      section("availabilitySection", "Availability", "SOLIDWORKS 2024 SP1, Revision Number 32.1"),
  ),
  [`sldworksapi/${reference("sldworks", "DAppEvents_FooNotifyEventHandler")}`]: page(
    "DAppEvents_FooNotifyEventHandler Delegate",
    "Fired for a foo.",
    syntax(
      "public delegate System.int DAppEvents_FooNotifyEventHandler( \n   System.int <i>Kind</i>\n)",
      `<h4>Parameters</h4><dl><dt>Kind</dt><dd>As defined in ${link("swconst", "swKind_e")}</dd></dl>`,
    ),
  ),
  [`swconst/${reference("swconst", "swKind_e")}`]: page(
    "swKind_e Enumeration",
    "Kinds of foo.",
    section(
      "enummembersSection",
      "Members",
      '<table class="FilteredItemListTable"><tr><th>Member</th><th>Description</th></tr>' +
        "<tr><td><b>swKindBig</b></td><td>0x10; Big one</td></tr><tr><td>swKindSmall</td><td>Small one</td></tr>" +
        "<tr><td>swKindSet</td><td>See System Options and Document Properties.</td></tr></table>",
    ),
  ),
  "swconst/SO_Foo.htm": page(
    "System Options > Foo",
    "To display the dialog, click Tools > Options.",
    "<table><tr><th>Setting</th><th>Get/Set Methods</th></tr>" +
      "<tr><td>Show foos</td><td>IApp::GetToggle(swKind_e.swKindSet)</td></tr></table>",
  ),
  "sldworksapi/ReleaseNotes-sldworksapi.html": page(
    "Release Notes",
    "",
    `<h5>Service Pack 2</h5><h6>New interfaces</h6><ul><li>${link("sldworks", "DAppEvents_FooNotifyEventHandler")}</li></ul>`,
  ),
  "sldworksapiprogguide/Overview/Units.htm": page("Units", `Lengths are in meters. See ${link("sldworks", "IApp.GetFoo").replace('href="', 'href="../../sldworksapi/')}.`, ""),
};

describe("the converted corpus", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "sw-convert-"));
  const source = path.join(directory, "pages");
  const root = path.join(directory, "corpus");
  afterAll(() => fs.rmSync(directory, { recursive: true, force: true }));

  for (const [name, topic] of Object.entries(PAGES)) {
    const file = path.join(source, `${name}.json`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(topic));
  }
  new CorpusWriter("2026", source, root).run();
  const pages = interfacePages(root);
  const examples = buildExamples(pages);
  const enums = buildEnumMembers(root);
  const derived = {
    "_enum_members.json": enums,
    "_examples.json": examples,
    "_usages.json": buildUsages(pages, Object.keys(enums), examples),
    "_guides.json": buildGuides(root),
  };
  for (const [name, data] of Object.entries(derived)) {
    fs.writeFileSync(path.join(root, name), JSON.stringify(data));
  }
  const tools = new SolidWorksTools(new DataStore(root));

  it("documents members with signature, parameters, release and examples", () => {
    const { content, url } = tools.get_page({ id: "IApp.GetFoo" });
    expect(url).toBe(`https://help.solidworks.com/2026/english/api/sldworksapi/${reference("sldworks", "IApp.GetFoo")}`);
    expect(content).toBe(
      [
        "# IApp.GetFoo", "", "Gets an IFoo.", "",
        "## Signature", "", "```csharp", "System.Object GetFoo(System.String Name, System.Int32 Kind)", "```", "",
        "## Parameters", "", "- `Name` (System.String): Its name", "- `Kind` (System.Int32): As defined in swKind_e", "",
        "## Return Value", "", "Foo or Nothing", "",
        "## Availability", "", "SOLIDWORKS 2024 SP1 and later", "",
        "## Examples", "",
        "- [Get Foo (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Foo_Example_VB.htm)", "",
        "## Guides", "", "- Units", "",
      ].join("\n"),
    );
    expect(tools.lookup_method({ interface: "App", member: "getfoo", format: "json" }).data).toMatchObject({
      type: "method",
      since: "2024 SP1",
      return_type: "System.Object",
      parameters: [
        { name: "Name", type: "System.String", description: "Its name" },
        { name: "Kind", type: "System.Int32", description: "As defined in swKind_e" },
      ],
    });
  });

  it("tells how to get an object from its accessors, whatever their capitalization", () => {
    expect(tools.find_usages({ name: "IFoo" }).returns).toMatchObject({ members: [{ id: "IApp.GetFoo" }] });
    expect(tools.get_page({ id: "IFoo" }).content).toContain("## How to get this object\n\n- `IApp.GetFoo`: Gets an IFoo.");
  });

  it("documents events, dated by the release notes", () => {
    const event = tools.get_page({ id: "DAppEvents_FooNotifyEventHandler" });
    expect(event.type).toBe("event");
    expect(event.content).toContain("- `Kind` (System.Int32): As defined in swKind_e");
    expect(event.content).toContain("SOLIDWORKS 2026 SP2 and later");
    expect(tools.find_usages({ name: "swKind_e" }).accepts).toMatchObject({ total: 2 });
  });

  it("documents enums", () => {
    expect(tools.get_enum_values({ enum: "swKind_e" }).values).toEqual([
      { member: "swKindBig", value: "16", description: "Big one" },
      { member: "swKindSmall", value: null, description: "Small one" },
      { member: "swKindSet", value: null, description: 'See "System Options > Foo".' },
    ]);
  });

  it("has a guide for each page of settings", () => {
    const setting = tools.get_page({ id: "System Options > Foo" });
    expect(setting.url).toBe("https://help.solidworks.com/2026/english/api/swconst/SO_Foo.htm");
    expect(setting.content).toContain("| Show foos | IApp::GetToggle(swKind_e.swKindSet) |");
    expect(tools.list_names({ docset: "swconst", kind: "guide" }).names).toEqual(["System Options > Foo"]);
    expect(tools.search_api({ query: "show foos option", limit: 1 }).results).toMatchObject([{ doc: { id: "System Options > Foo" } }]);
  });

  it("knows its release", () => {
    expect(tools.list_docsets({}).solidworks_version).toBe("2026");
    expect(tools.get_page({ id: "Release Notes 2026" }).content).toContain("## Service Pack 2");
  });

  it("reports members newer than the release code must run on", () => {
    const code = "Dim app As SldWorks.App\nDim foo As Object\nSet foo = app.GetFoo(\"a\", 1)";
    expect(tools.check_code({ code }).issues).toEqual([]);
    expect(tools.check_code({ code, version: "2024 SP1" }).issues).toEqual([]);
    expect(tools.check_code({ code, version: "2024" }).issues).toMatchObject([
      { kind: "not_available", symbol: "IApp.GetFoo", line: 3 },
    ]);
    expect(tools.check_code({ code, version: "latest" }).error).toBe("Invalid arguments");
  });
});

it("reads a page whose title doesn't say what it is", () => {
  expect(readReferenceTopic(page("Something", "Text.", "")).kind).toBe("");
});
