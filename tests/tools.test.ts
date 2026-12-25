import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { DataStore } from "../server/store";
import { SolidWorksTools, type ToolResult } from "../server/tools";
import { corpusRoot, makeStore } from "./helpers";

interface Hit {
  doc: Record<string, unknown> & { id: string };
  matched_members?: unknown;
}

const ids = (result: ToolResult): string[] => (result.results as Hit[]).map(({ doc }) => doc.id);

describe("tools on a small corpus", () => {
  const FEATURE = { summary: "Feature creation details", categories: ["api", "automation"] };
  const store = makeStore(
    [
      { id: "IFoo.Match", ...FEATURE },
      { id: "IFoo.OtherDocset", ...FEATURE, docset: "swpublished" },
      { id: "IFoo.OtherType", ...FEATURE, type: "property" },
      { id: "IBar.OtherInterface", ...FEATURE },
      { id: "IFoo.OtherCategory", ...FEATURE, categories: ["api"] },
      { id: "IFoo.NoCategories", ...FEATURE, categories: null },
      {
        id: "IFoo.Run",
        data: {
          related: ["IFoo.Match", "IBar.Run", ...Array.from({ length: 148 }, (_, index) => `IBaz.Run${index}`)],
          examples: ["A", "B", "C"].map((title) => ({ title, href: `${title}_Example_VB.htm` })),
          example_notes: "See the IBar examples.",
        },
      },
      { id: "Running Things", summary: "How to run a feature." },
      { id: "Stopping Things" },
    ],
    { "_guides.json": { "IFoo.Run": ["Running Things", "Unknown Guide", "Stopping Things"] } },
  );
  const tools = new SolidWorksTools(store);

  it("combine all search filters", () => {
    const filters = { docset: "sldworksapi", type: "method", interface: "IFoo", categories: ["api", "automation"] };
    expect(ids(tools.searchApi({ query: "create feature", ...filters }))).toEqual(["IFoo.Match"]);
  });

  it("take limits as text, and allow for ones the schema would have rejected", () => {
    const count = (limit: unknown) => ids(tools.searchApi({ query: "feature", limit })).length;
    expect([count("2"), count(2.9), count(-1), count("many"), count(1e9)]).toEqual([2, 2, 0, 7, 7]);
  });

  it("limit the examples and the guides, whatever the capitalization of the member", () => {
    const run = (args: Record<string, unknown>) => tools.getExamples({ interface: "ifoo", member: "RUN", ...args });
    expect(run({})).toMatchObject({
      member: "IFoo.Run",
      total: 3,
      examples: [{ title: "A" }, { title: "B" }, { title: "C" }],
      notes: "See the IBar examples.",
      guides: [{ id: "Running Things" }, { id: "Stopping Things" }],
    });
    expect(run({ limit: 1 })).toMatchObject({ examples: [{ title: "A" }], next_offset: 1 });
    expect(run({ limit: 1 }).guides).toHaveLength(1);
    const second = run({ limit: 1, offset: 1 });
    expect(second.examples).toMatchObject([{ title: "B" }]);
    expect(second).not.toHaveProperty("guides");
    expect(second).not.toHaveProperty("notes");
  });

  it("list related pages up to the limit", () => {
    const related = (limit?: number) => tools.findRelated({ interface: "IFoo", member: "Run", limit });
    expect(related(1)).toMatchObject({ total: 150, related: ["IFoo.Match"], next_offset: 1 });
    expect(related().related).toHaveLength(20);
    expect(related(1000).related).toHaveLength(100);
  });

  it("do without the derived indexes", () => {
    const bare = new SolidWorksTools(makeStore([{ id: "IFoo.Run" }, { id: "swFoo_e", data: { values: [] } }]));
    expect(bare.findUsages({ name: "IFoo" })).toMatchObject({ returns: { total: 0 }, accepts: { total: 0 } });
    expect(bare.getExamples({ query: "run" })).toMatchObject({ total: 0, examples: [] });
    expect(bare.getExamples({ interface: "IFoo", member: "Run" })).toMatchObject({ total: 0, examples: [] });
    expect(bare.getEnumValues({ enum: "swFoo_e" })).toMatchObject({ total: 0, values: [] });
  });
});

const store = new DataStore(corpusRoot);
const tools = new SolidWorksTools(store);

/** Follows next_offset to the end, collecting `field` from every page. */
function collect(call: (offset: number) => ToolResult, field: string): { items: unknown[]; total: unknown } {
  const items: unknown[] = [];
  let offset: unknown = 0;
  let total: unknown;
  while (typeof offset === "number") {
    const result = call(offset);
    items.push(...(result[field] as unknown[]));
    total = result.total;
    offset = result.next_offset;
  }
  return { items, total };
}

describe("lists in pages", () => {
  it("reach every search match exactly once", () => {
    const { items, total } = collect((offset) => tools.searchApi({ query: "mate", limit: 50, offset }), "results");
    expect(total).toBeGreaterThan(500);
    expect(items).toHaveLength(Number(total));
    expect(new Set((items as Hit[]).map(({ doc }) => doc.id)).size).toBe(total);
  });

  it.each<[string, (offset: number) => ToolResult, string]>([
    ["names", (offset) => tools.listNames({ docset: "swconst", limit: 300, offset }), "names"],
    ["enum values", (offset) => tools.getEnumValues({ enum: "swUserPreferenceToggle_e", offset }), "values"],
    ["members", (offset) => tools.getInterfaceMembers({ interface: "IModelDoc2", details: true, offset }), "members"],
    ["examples", (offset) => tools.getExamples({ query: "drawing", limit: 50, offset }), "examples"],
    [
      "examples of a member",
      (offset) => tools.getExamples({ interface: "IModelDocExtension", member: "SelectByID2", limit: 7, offset }),
      "examples",
    ],
    [
      "related members",
      (offset) => tools.findRelated({ interface: "IModelDocExtension", member: "SelectByID2", limit: 4, offset }),
      "related",
    ],
  ])("cover all %s", (_name, call, field) => {
    const { items, total } = collect(call, field);
    expect(total).toBeGreaterThan(5);
    expect(items).toHaveLength(Number(total));
    expect(new Set(items.map((item) => JSON.stringify(item))).size).toBe(total);
  });

  it("have the length that the tool descriptions give", () => {
    expect(tools.getEnumValues({ enum: "swCommands_e" }).values).toHaveLength(200);
    expect(tools.getInterfaceMembers({ interface: "IModelDoc2", details: true }).members).toHaveLength(100);
    expect(tools.getExamples({ query: "drawing" }).examples).toHaveLength(10);
    expect(tools.listNames({}).names).toHaveLength(100);
    expect(tools.findUsages({ name: "IFace2" }).accepts).toHaveProperty("members.length", 25);
  });

  it("end cleanly past the last item", () => {
    const past = tools.searchApi({ query: "SelectByID2", offset: 1_000_000 });
    expect(past.results).toEqual([]);
    expect(past).not.toHaveProperty("next_offset");
  });
});

describe("solidworks_search_api", () => {
  it("returns compact hits, and keywords only when asked", () => {
    const [hit] = tools.searchApi({ query: "SelectByID2", limit: 1 }).results as Hit[];
    expect(hit?.doc).toMatchObject({ id: "IModelDocExtension.SelectByID2", title: "SelectByID2", docset: "sldworksapi" });
    expect(fs.existsSync(path.join(corpusRoot, String(hit?.doc.path)))).toBe(true);
    for (const internal of ["keywords", "details", "page"]) {
      expect(hit?.doc).not.toHaveProperty(internal);
    }
    expect(tools.searchApi({ query: "SelectByID2", limit: 1, verbose: true }).results).toMatchObject([
      { doc: { keywords: expect.arrayContaining(["select"]) } },
    ]);
    expect(tools.searchApi({ query: "SelectByID2", limit: 1, format: "json" }).results).toMatchObject([
      { doc: { path: "json/sldworksapi/interfaces/IModelDocExtension/SelectByID2.json" } },
    ]);
  });

  it("keeps default responses small", () => {
    const result = tools.searchApi({ query: "create an extrusion feature" });
    expect(result.results).toHaveLength(10);
    expect(JSON.stringify(result).length).toBeLessThan(8_000);
  });

  it("explains filters that name nothing", () => {
    const note = (args: Record<string, unknown>) => tools.searchApi({ query: "select", ...args }).note;
    expect(note({ docset: "nope" })).toContain("'nope' does not exist");
    expect(note({ interface: "IModelDocExtnsion" })).toContain("Did you mean: IModelDocExtension");
    expect(note({ interface: "IFeature", docset: "swpublished" })).toContain("is in docset 'sldworksapi'");
    expect(note({ categories: ["sketching"] })).toContain("sketches");
    expect(note({ query: "zzzzqqqq" })).toBeUndefined();
  });

  it("ignores the case of its filters", () => {
    for (const filter of [{ docset: "SWCONST" }, { categories: ["Selections"] }, { interface: "imodeldoc2" }]) {
      expect(tools.searchApi({ query: "select", ...filter, limit: 1 }).results).toHaveLength(1);
    }
  });

  it("finds an enum by one of its members", () => {
    expect(tools.searchApi({ query: "swdocpart", limit: 1 }).results).toMatchObject([
      { doc: { id: "swDocumentTypes_e" }, matched_members: [{ member: "swDocPART", value: "1" }] },
    ]);
    expect(ids(tools.searchApi({ query: "what is swSelFACES", limit: 1 }))).toEqual(["swSelectType_e"]);
    // Without a number where the documentation has none.
    expect(tools.searchApi({ query: "swStepExportFaceEdgeProps", limit: 1 }).results).toMatchObject([
      { matched_members: [{ member: "swStepExportFaceEdgeProps", value: null }] },
    ]);
  });

  it("finds events by the object that raises them", () => {
    const events = ids(tools.searchApi({ query: "file save", type: "event", interface: "IPartDoc", limit: 5 }));
    expect(events.length).toBeGreaterThan(2);
    expect(events.filter((id) => !id.startsWith("DPartDocEvents_"))).toEqual([]);
    expect(ids(tools.searchApi({ query: "PartDoc FileSaveNotify", limit: 1 }))).toEqual([
      "DPartDocEvents_FileSaveNotifyEventHandler",
    ]);
  });
});

describe("solidworks_get_page", () => {
  it("opens guides, event handlers and members by id", () => {
    expect(tools.getPage({ id: "persistent reference ids" })).toMatchObject({
      id: "Persistent Reference IDs",
      type: "pattern",
      path: "progguide/patterns/persistent-reference-ids.md",
      url: expect.stringMatching(/^https:\/\/help\.solidworks\.com\/2026\/english\/api\/sldworksapiprogguide\/.*\.htm$/),
    });
    expect(tools.getPage({ id: "DAssemblyDocEvents_FileSaveNotifyEventHandler" }).content).toContain("about to be saved");
    expect(tools.getPage({ id: "IModelDocExtension.SelectByID2" }).content).toContain(
      "System.Boolean SelectByID2(System.String Name, System.String Type,",
    );
  });

  it("finds pages by variants of their id", () => {
    for (const id of [
      "IModelDocExtension::SelectByID2",
      "ModelDocExtension.SelectByID2",
      "SldWorks.ModelDocExtension.SelectByID2",
      "SolidWorks.Interop.sldworks.IModelDocExtension.SelectByID2",
    ]) {
      expect(tools.getPage({ id }).id).toBe("IModelDocExtension.SelectByID2");
    }
    expect(tools.getPage({ id: "swSelectType" }).id).toBe("swSelectType_e");
  });

  it("returns long pages in parts", () => {
    const first = tools.getPage({ id: "swCommands_e" });
    expect(first.content).toHaveLength(40_000);
    expect(tools.getPage({ id: "swCommands_e", offset: first.next_offset }).content).not.toBe(first.content);
    expect(tools.getPage({ id: "ISketchManager" })).not.toHaveProperty("next_offset");
  });

  it("suggests ids for a miss", () => {
    expect(tools.getPage({ id: "Persistant Reference IDs" })).toMatchObject({
      error: "Not found",
      suggestions: expect.arrayContaining(["Persistent Reference IDs"]),
    });
  });

  it("tells which member to use instead of an obsolete one", () => {
    expect(tools.getPage({ id: "ISldWorks.OpenDoc" })).toMatchObject({ obsolete: true, superseded_by: ["ISldWorks.OpenDoc6"] });
    expect(tools.getPage({ id: "IPropertyManagerPage2Handler5.OnButtonPress" })).toMatchObject({
      obsolete: true,
      superseded_by: ["IPropertyManagerPage2Handler9.OnButtonPress"],
    });
    expect(tools.getPage({ id: "ISldWorks.OpenDoc6" })).not.toHaveProperty("obsolete");
  });

  it("lists every member on the interface's page, obsolete ones apart", () => {
    const members = tools.getInterfaceMembers({ interface: "IAssemblyDoc" }).members as string[];
    const content = String(tools.getPage({ id: "IAssemblyDoc" }).content);
    expect(members.length).toBeGreaterThan(150);
    expect(members.filter((name) => !content.includes(`\`${name}\``))).toEqual([]);
    expect(content).toContain("- `CreateMate`: Creates a mate with the specified feature data object.");
    expect(content.indexOf("`AddMate5`")).toBeGreaterThan(content.indexOf("## Obsolete members"));
  });

  it("tells on interface and enum pages where they are used", () => {
    expect(tools.getPage({ id: "ISketch" }).content).toMatch(/## How to get this object\n\n- `IFeature\.GetSpecificFeature2`: /);
    expect(tools.getPage({ id: "swDocumentTypes_e" }).content).toMatch(/## Used by\n\n- `ISldWorks\.OpenDoc6`: /);
    expect(tools.getPage({ id: "IFace2" }).content).toMatch(/- and \d+ more: solidworks_find_usages/);
    // A property both returns and accepts its value, but is listed once.
    const users = String(tools.getPage({ id: "swZoneSizeDistribution_e" }).content).match(/^- `\w+\.\w+`/gm) ?? [];
    expect(users.length).toBeGreaterThan(0);
    expect(new Set(users).size).toBe(users.length);
  });

  it("has the availability and the examples of an interface", () => {
    const { content } = tools.getPage({ id: "IAdvancedHoleElementData" });
    expect(content).toContain("## Availability\n\nListed as new in SOLIDWORKS 2018 SP0 by the release notes.");
    expect(content).toContain("## Examples\n\n- [");
  });

  it("keeps what the help says about how to get an object, where that is more than a call", () => {
    expect(tools.getPage({ id: "ICornerManagementFolder" }).content).toContain(
      "- IFeatureManager::GetCornerManagementFolders and then IFeature::GetSpecificFeature2",
    );
    expect(tools.getPage({ id: "ISketch" }).content).not.toContain("## Accessors");
  });
});

describe("solidworks_lookup_method", () => {
  const member = { interface: "imodeldocextension", member: "selectbyid2" };

  it("resolves names whatever their case and reports the canonical spelling", () => {
    expect(tools.lookupMethod(member)).toMatchObject({
      interface: "IModelDocExtension",
      member: "SelectByID2",
      path: "sldworksapi/interfaces/IModelDocExtension/SelectByID2.md",
      content: expect.stringContaining("# IModelDocExtension.SelectByID2"),
      url: expect.stringMatching(/\/sldworksapi\/.*IModelDocExtension~SelectByID2\.html$/),
    });
    expect(tools.lookupMethod({ interface: "ModelDocExtension", member: "IModelDocExtension::SelectByID2" }).member).toBe("SelectByID2");
    expect(tools.lookupMethod({ interface: "IModelDocExtension", member: "GetPersistReference3" }).content).toContain(
      "## Guides\n\n- Persistent Reference IDs",
    );
  });

  it("returns structured data for the json format", () => {
    expect(tools.lookupMethod({ ...member, format: "json" })).toMatchObject({
      path: "json/sldworksapi/interfaces/IModelDocExtension/SelectByID2.json",
      data: {
        title: "IModelDocExtension.SelectByID2",
        return_type: "System.Boolean",
        parameters: expect.arrayContaining([expect.objectContaining({ name: "Name", type: "System.String" })]),
      },
    });
  });

  it("suggests close names, and where the member is", () => {
    expect(tools.lookupMethod({ interface: "IModelDoc3", member: "Rebuild" })).toMatchObject({
      error: "Not found",
      suggestions: expect.arrayContaining(["IModelDoc2"]),
    });
    expect(tools.lookupMethod({ interface: "IModelDocExtension", member: "SelectByIDs" })).toMatchObject({
      suggestions: expect.arrayContaining(["SelectByID", "SelectByID2"]),
    });
    expect(tools.lookupMethod({ interface: "ISldWorks", member: "SelectByID2" })).toMatchObject({
      declared_on: ["IModelDocExtension"],
    });
    // In the docset the interface is in, though none was named.
    expect(tools.lookupMethod({ interface: "ISwAddin", member: "ConnectSW" })).toMatchObject({
      message: "Member 'ConnectSW' not found on ISwAddin.",
      suggestions: ["ConnectToSW"],
    });
  });

  it("points to the page of an event", () => {
    expect(tools.lookupMethod({ interface: "PartDoc", member: "FileSaveNotify" })).toMatchObject({
      error: "Not found",
      suggestions: ["DPartDocEvents_FileSaveNotifyEventHandler"],
    });
  });

  it("rejects unknown docsets and lists the valid ones", () => {
    for (const result of [
      tools.lookupMethod({ ...member, docset: "nope" }),
      tools.getExamples({ ...member, docset: "nope" }),
      tools.listNames({ docset: "nope" }),
    ]) {
      expect(result).toMatchObject({ error: "Unknown docset", available: expect.arrayContaining(["sldworksapi", "swconst"]) });
    }
  });
});

describe("solidworks_get_interface_members", () => {
  it("lists the members and suggests names for typos", () => {
    const result = tools.getInterfaceMembers({ interface: "imodeldocextension" });
    expect(result).toMatchObject({ interface: "IModelDocExtension", members: expect.arrayContaining(["SelectByID2"]) });
    expect(result.members).toHaveLength(Number(result.total));
    expect(result.member_count).toBe(result.total);
    expect(tools.getInterfaceMembers({ interface: "IModelDocExtensio" })).toMatchObject({
      error: "Not found",
      suggestions: expect.arrayContaining(["IModelDocExtension"]),
    });
  });

  it("describes members on request and filters by description", () => {
    const filter = { interface: "ISketchManager", filter: "circle" };
    const { members, total } = tools.getInterfaceMembers({ ...filter, details: true }) as {
      members: Array<{ name: string; summary: string }>;
      total: number;
    };
    expect(total).toBe(members.length);
    expect(members).toContainEqual(expect.objectContaining({ name: "CreateCircle", type: "method" }));
    expect(members.filter(({ summary }) => !summary)).toEqual([]);
    expect(tools.getInterfaceMembers(filter)).toMatchObject({ total, members: members.map(({ name }) => name) });
    expect(tools.getInterfaceMembers(filter).member_count).toBeGreaterThan(total);
    const described = tools.getInterfaceMembers({ interface: "ISketchManager", filter: "specified radius" });
    expect(described.total).toBeGreaterThan(0);
  });
});

describe("solidworks_get_enum_values", () => {
  it("resolves names whatever their case, and suggests close ones", () => {
    expect(tools.getEnumValues({ enum: "swselecttype_e" }).enum).toBe("swSelectType_e");
    expect(tools.getEnumValues({ enum: "swSelctType_e" })).toMatchObject({
      error: "Not found",
      suggestions: expect.arrayContaining(["swSelectType_e"]),
    });
  });

  it("tells what the enum is for, with its remarks on the first page", () => {
    const first = tools.getEnumValues({ enum: "swSelectType_e", limit: 1 });
    expect(first).toMatchObject({ url: expect.stringContaining("swSelectType_e.html"), remarks: expect.stringContaining("|") });
    expect(tools.getEnumValues({ enum: "swSelectType_e", limit: 1, offset: 1 })).not.toHaveProperty("remarks");
  });

  it("says when the numbers are undocumented instead of returning blanks", () => {
    const result = tools.getEnumValues({ enum: "swUserPreferenceToggle_e", limit: 5 });
    expect(result).toMatchObject({ total: 826, next_offset: 5, note: expect.stringContaining("don't guess") });
    expect(result.values).toHaveLength(5);
    expect(result.values).toContainEqual(expect.objectContaining({ value: null }));
    expect(tools.getEnumValues({ enum: "swDocumentTypes_e" })).not.toHaveProperty("note");
  });

  it("filters by name and description", () => {
    const readOnly = tools.getEnumValues({ enum: "swGetOpenFileNameOptions_e", filter: "read only" });
    expect(readOnly.values).toMatchObject([{ member: "swGetOpenFileNameOptions_ReadOnly" }]);
  });

  it("names the settings page of a preference", () => {
    const { values } = tools.getEnumValues({ enum: "swUserPreferenceToggle_e", filter: "swStepExportFaceEdgeProps" });
    expect(values).toMatchObject([{ description: 'See "System Options > Export > STEP".' }]);
    expect(tools.getPage({ id: "System Options > Export > STEP" }).content).toContain("203 = STEP AP203 format");
    expect(ids(tools.searchApi({ query: "STEP export options", limit: 1 }))).toEqual(["System Options > Export > STEP"]);
  });
});

describe("solidworks_find_usages", () => {
  interface Listing {
    total: number;
    members: Array<{ id: string; obsolete?: boolean }>;
    next_offset?: number;
  }
  const usages = (args: Record<string, unknown>) =>
    tools.findUsages(args) as { name: string; obsolete_not_listed?: number } & Record<string, Listing | undefined>;
  const members = (listing: Listing | undefined) => listing?.members.map(({ id }) => id) ?? [];

  it("tells how to get an object, looking through System.Object", () => {
    const faces = usages({ name: "Face2", limit: 200 });
    expect(faces.name).toBe("IFace2");
    expect(members(faces.returns)).toEqual(expect.arrayContaining(["IBody2.GetFaces", "IFeature.GetFaces"]));
    expect(members(usages({ name: "ISketch" }).returns)).toContain("IFeature.GetSpecificFeature2");
    expect(members(usages({ name: "IExtrudeFeatureData2" }).returns)).toContain("IFeature.GetDefinition");
  });

  it("finds the members an enum is for, leaving out obsolete ones unless asked", () => {
    const { accepts, obsolete_not_listed: hidden } = usages({ name: "swSelectType_e", role: "accepts", limit: 200 });
    expect(members(accepts)[0]).toBe("IModelDocExtension.SelectByID2");
    expect(accepts?.members.some(({ obsolete }) => obsolete)).toBe(false);
    const all = usages({ name: "swSelectType_e", role: "accepts", limit: 200, include_obsolete: true });
    expect(all.accepts?.total).toBe((accepts?.total ?? 0) + Number(hidden));
    expect(all).not.toHaveProperty("obsolete_not_listed");
  });

  it("pages, and suggests names for a miss", () => {
    const first = usages({ name: "IFace2", role: "returns", limit: 3 }).returns;
    const second = usages({ name: "IFace2", role: "returns", limit: 3, offset: first?.next_offset }).returns;
    expect(members(second)).toHaveLength(3);
    expect(members(second)).not.toEqual(members(first));
    expect(tools.findUsages({ name: "IFeatur" }).suggestions).toContain("IFeature");
  });
});

describe("solidworks_get_examples", () => {
  it("links to the published pages of a member's examples", () => {
    expect(tools.getExamples({ interface: "IModelDocExtension", member: "SelectByID2" }).examples).toContainEqual({
      title: "Create Cylinder (C++)",
      url: "https://help.solidworks.com/2026/english/api/sldworksapi/Create_Cylinder_Example_CPlusPlus_COM.htm",
    });
    // Each part of the help has its examples in its own folder.
    const { examples } = tools.getExamples({ interface: "ICosmosMotionStudyResults", member: "GetValues" });
    expect(examples).toContainEqual({
      title: "Create Plots and Get Values (VBA)",
      url: "https://help.solidworks.com/2026/english/api/swmotionstudyapi/Create_Plots_and_Get_Values_Example_VB.htm",
    });
  });

  it("finds examples by what they do, along with guides", () => {
    const { examples } = tools.getExamples({ query: "save file as pdf", limit: 5 }) as {
      examples: Array<{ title: string; url: string; members: string[] }>;
    };
    expect(examples[0]?.title).toMatch(/^Save File as PDF/i);
    expect(examples[0]?.url).toMatch(/^https:.*\.htm$/);
    expect(examples.flatMap(({ members }) => members)).toContain("IModelDocExtension.SaveAs");
    const drawings = tools.getExamples({ query: "drawing", limit: 50 }).examples as typeof examples;
    expect(Math.max(...drawings.map(({ members }) => members.length))).toBe(8);
    expect(tools.getExamples({ query: "message pump", limit: 3 }).guides).toContainEqual(
      expect.objectContaining({ docset: "progguide" }),
    );
  });

  it("asks for a member or a query", () => {
    for (const args of [{}, { interface: "IModelDoc2" }, { member: "SaveAs3" }]) {
      expect(tools.getExamples(args)).toMatchObject({ error: "Invalid arguments", message: expect.stringContaining("member") });
    }
  });
});

describe("solidworks_list_docsets and solidworks_list_names", () => {
  it("counts what each docset has", () => {
    const { solidworks_version: release, docsets } = tools.listDocsets() as {
      solidworks_version: string;
      docsets: Array<Record<string, any>>;
    };
    expect(release).toBe("2026");
    const byName = new Map(docsets.map((entry) => [entry.docset, entry]));
    expect(byName.get("sldworksapi")).toMatchObject({ description: expect.stringContaining("reference") });
    expect(byName.get("sldworksapi")?.interfaces).toBeGreaterThan(400);
    expect(byName.get("sldworksapi")?.events).toBeGreaterThan(200);
    expect(byName.get("swconst")?.enums).toBeGreaterThan(900);
    expect(byName.get("progguide")?.guides).toBeGreaterThan(100);
  });

  it("lists names by kind, from the docset that has them", () => {
    const interfaces = tools.listNames({ filter: "FEATURE", limit: 3 });
    expect(interfaces).toMatchObject({ kind: "interface", next_offset: 3 });
    expect((interfaces.names as string[]).filter((name) => !/feature/i.test(name))).toEqual([]);
    expect(tools.listNames({ docset: "swconst", filter: "selecttype" })).toMatchObject({
      kind: "enum",
      names: expect.arrayContaining(["swSelectType_e"]),
    });
    expect(tools.listNames({ kind: "enum" }).docset).toBe("swconst");
    expect((tools.listNames({ filter: "partdoc" }).names as string[]).filter((name) => !name.startsWith("I"))).toEqual([]);
    expect(tools.listNames({ kind: "event", filter: "PartDocEvents_FileSaveN" }).names).toEqual([
      "DPartDocEvents_FileSaveNotifyEventHandler",
    ]);
    expect(tools.listNames({ kind: "guide", filter: "persistent" })).toMatchObject({
      docset: "progguide",
      names: ["Persistent Reference IDs"],
    });
  });

  it("describes names on request", () => {
    expect(tools.listNames({ filter: "ISketchManager", details: true }).names).toEqual([
      { name: "ISketchManager", summary: "Provides access to sketch-creation routines." },
    ]);
  });
});
