import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { buildEnumMembers, buildExamples, buildGuides, buildUsages, interfacePages } from "../scripts/build_derived_indexes";
import { validateArguments } from "../server/schema";
import { DataStore, SolidWorksTools, resolve_data_root } from "../server/solidworks_mcp_server";
import { DOC_CATEGORIES } from "../server/tools";

const root = resolve_data_root(undefined);

describe.skipIf(!fs.existsSync(root))("access to the corpus", () => {
  const store = new DataStore(root);
  const tools = new SolidWorksTools(store);
  const documents = store.search().documents ?? [];
  const search = (args: Record<string, unknown>) =>
    tools.search_api(args) as {
      results: Array<{ doc: Record<string, unknown>; matched_members?: unknown }>;
      note?: string;
    };

  it("can open every page search can return", () => {
    const unreachable = documents.filter((doc) => {
      const page = store.resolve_page(String(doc.id));
      return !page || !fs.existsSync(page.path);
    });
    expect(unreachable.map((doc) => doc.id)).toEqual([]);
  });

  it("lists every documented interface in both catalogs", () => {
    const documented = documents.filter((doc) => doc.type === "interface").map((doc) => doc.title);
    for (const index of [store.index(), store.json_index()]) {
      const listed = Object.assign({}, ...Object.values(index.docsets ?? {}).map(({ interfaces }) => interfaces));
      expect(documented.filter((name) => !Object.hasOwn(listed, String(name)))).toEqual([]);
    }
  });

  it("has derived indexes that match the pages", () => {
    const read = (name: string): unknown => JSON.parse(fs.readFileSync(path.join(root, name), "utf8"));
    const enums = buildEnumMembers(root);
    expect(read("_enum_members.json")).toEqual(enums);
    const pages = interfacePages(root);
    const examples = buildExamples(pages);
    expect(read("_examples.json")).toEqual(examples);
    expect(read("_usages.json")).toEqual(buildUsages(pages, Object.keys(enums), examples));
    expect(read("_guides.json")).toEqual(buildGuides(root));
  }, 60_000);

  describe("solidworks_get_page", () => {
    it("opens guides, event handlers and members by id", () => {
      const guide = tools.get_page({ id: "persistent reference ids" });
      expect(guide.id).toBe("Persistent Reference IDs");
      expect(guide.path).toBe("progguide/patterns/persistent-reference-ids.md");
      expect(
        tools.get_page({ id: "DAssemblyDocEvents_FileSaveNotifyEventHandler" }).content,
      ).toContain("about to be saved");
      expect(tools.get_page({ id: "IModelDocExtension.SelectByID2" }).content).toContain(
        "System.Boolean SelectByID2(System.String Name, System.String Type,",
      );
    });

    it("returns long pages in parts", () => {
      const first = tools.get_page({ id: "swCommands_e" });
      expect(String(first.content)).toHaveLength(40_000);
      const second = tools.get_page({ id: "swCommands_e", offset: first.next_offset });
      expect(second.content).not.toBe(first.content);
      expect(tools.get_page({ id: "ISketchManager" })).not.toHaveProperty("next_offset");
    });

    it("suggests ids for a miss", () => {
      const miss = tools.get_page({ id: "Persistant Reference IDs" });
      expect(miss.error).toBe("Not found");
      expect(miss.suggestions).toContain("Persistent Reference IDs");
    });
  });

  describe("enums", () => {
    it("finds an enum by one of its members", () => {
      const [hit] = search({ query: "swdocpart", limit: 1 }).results;
      expect(hit?.doc.id).toBe("swDocumentTypes_e");
      expect(hit?.matched_members).toEqual([{ member: "swDocPART", value: "1" }]);
      expect(search({ query: "what is swSelFACES", limit: 1 }).results[0]?.doc.id).toBe("swSelectType_e");
      expect(search({ query: "swDocPART", type: "method" }).results).not.toContainEqual(
        expect.objectContaining({ matched_members: expect.anything() }),
      );
    });

    it("says when the numbers are undocumented instead of returning blanks", () => {
      const result = tools.get_enum_values({ enum: "swUserPreferenceToggle_e", limit: 5 });
      expect(result.values).toHaveLength(5);
      expect(result).toMatchObject({ total: 826, truncated: true });
      expect((result.values as Array<{ value: unknown }>)[0]?.value).toBeNull();
      expect(result.note).toContain("don't guess");
      expect(tools.get_enum_values({ enum: "swDocumentTypes_e" })).not.toHaveProperty("note");
    });

    it("names the settings page of a preference", () => {
      const { values } = tools.get_enum_values({ enum: "swUserPreferenceToggle_e", filter: "swStepExportFaceEdgeProps" });
      expect(values).toMatchObject([{ description: 'See "System Options > Export > STEP".' }]);
      expect(tools.get_page({ id: "System Options > Export > STEP" }).content).toContain("203 = STEP AP203 format");
      expect(search({ query: "STEP export options", limit: 1 }).results[0]?.doc.id).toBe("System Options > Export > STEP");
    });

    it("says that the last page is the last", () => {
      const last = tools.get_enum_values({ enum: "swUserPreferenceToggle_e", offset: 800 });
      expect(last).toMatchObject({ truncated: false });
      expect(last).not.toHaveProperty("next_offset");
    });

    it("filters members and agrees across formats", () => {
      const filter = { enum: "swUserPreferenceToggle_e", filter: "3mf" };
      const json = tools.get_enum_values(filter);
      expect(json.total).toBeGreaterThan(0);
      expect(json.total).toBeLessThan(20);
      expect(tools.get_enum_values({ ...filter, format: "markdown" }).values).toEqual(json.values);
    });
  });

  describe("events", () => {
    const handler = "DPartDocEvents_FileSaveNotifyEventHandler";

    it("are found by the object that raises them", () => {
      const { results } = search({ query: "file save", type: "event", interface: "IPartDoc", limit: 5 });
      expect(results.length).toBeGreaterThan(2);
      expect(results.every(({ doc }) => String(doc.id).startsWith("DPartDocEvents_"))).toBe(true);
      expect(search({ query: "PartDoc FileSaveNotify", limit: 1 }).results[0]?.doc.id).toBe(handler);
      expect(tools.lookup_method({ interface: "PartDoc", member: "FileSaveNotify" })).toMatchObject({
        error: "Not found",
        suggestions: [handler],
      });
    });

    it("of outdated handlers lead to the current ones", () => {
      expect(tools.get_page({ id: "IPropertyManagerPage2Handler5.OnButtonPress" })).toMatchObject({
        obsolete: true,
        superseded_by: ["IPropertyManagerPage2Handler9.OnButtonPress"],
      });
    });
  });

  it("tells how each argument is passed", () => {
    const signature = (id: string) => String(tools.get_page({ id }).content);
    expect(signature("ISldWorks.OpenDoc6")).toContain("ref System.Int32 Errors, ref System.Int32 Warnings");
    expect(signature("ICustomPropertyManager.Get6")).toContain("out System.String ValOut");
  });

  describe("solidworks_find_usages", () => {
    interface Listing {
      total: number;
      members: Array<{ id: string; obsolete?: boolean }>;
      next_offset?: number;
    }
    const usages = (args: Record<string, unknown>) =>
      tools.find_usages(args) as { name: string; obsolete_not_listed?: number } & Record<string, Listing | undefined>;
    const ids = (listing: Listing | undefined) => listing?.members.map(({ id }) => id) ?? [];

    it("tells how to get an object, looking through System.Object", () => {
      const faces = usages({ name: "Face2", limit: 200 });
      expect(faces.name).toBe("IFace2");
      expect(ids(faces.returns)).toEqual(expect.arrayContaining(["IBody2.GetFaces", "IFeature.GetFaces"]));
      expect(ids(usages({ name: "ISketch" }).returns)).toContain("IFeature.GetSpecificFeature2");
      expect(ids(usages({ name: "IExtrudeFeatureData2" }).returns)).toContain("IFeature.GetDefinition");
    });

    it("finds the members an enum is for, leaving out obsolete ones unless asked", () => {
      const { accepts, obsolete_not_listed: hidden } = usages({ name: "swSelectType_e", role: "accepts", limit: 200 });
      expect(ids(accepts)[0]).toBe("IModelDocExtension.SelectByID2");
      expect(accepts?.members.some(({ obsolete }) => obsolete)).toBe(false);
      const all = usages({ name: "swSelectType_e", role: "accepts", limit: 200, include_obsolete: true });
      expect(all.accepts?.total).toBe((accepts?.total ?? 0) + Number(hidden));
      expect(all).not.toHaveProperty("obsolete_not_listed");
    });

    it("pages, and suggests names for a miss", () => {
      const first = usages({ name: "IFace2", role: "returns", limit: 3 }).returns;
      const second = usages({ name: "IFace2", role: "returns", limit: 3, offset: first?.next_offset }).returns;
      expect(ids(second)).toHaveLength(3);
      expect(ids(second)).not.toEqual(ids(first));
      expect(tools.find_usages({ name: "IFeatur" }).suggestions).toContain("IFeature");
    });

    it("is summed up on interface and enum pages", () => {
      expect(tools.get_page({ id: "ISketch" }).content).toMatch(
        /## How to get this object\n\n- `IFeature\.GetSpecificFeature2`: /,
      );
      expect(tools.get_page({ id: "swDocumentTypes_e" }).content).toMatch(/## Used by\n\n- `ISldWorks\.OpenDoc6`: /);
    });
  });

  describe("examples", () => {
    it("links to the published page and drops links that are not examples", () => {
      const { examples } = tools.get_examples({ interface: "IModelDocExtension", member: "SelectByID2" });
      expect(examples).toContainEqual({
        title: "Create Cylinder (C++)",
        url: "https://help.solidworks.com/2026/english/api/sldworksapi/Create_Cylinder_Example_CPlusPlus_COM.htm",
      });
      expect(JSON.stringify(examples)).not.toContain("ms-xhelp");
    });

    it("finds examples by what they do", () => {
      const { examples } = tools.get_examples({ query: "save file as pdf", limit: 5 }) as {
        examples: Array<{ title: string; url: string; members: string[] }>;
      };
      expect(examples[0]?.title).toMatch(/^Save File as PDF/i);
      expect(examples[0]?.url).toMatch(/^https:.*\.htm$/);
      expect(examples.flatMap((example) => example.members)).toContain("IModelDocExtension.SaveAs");
    });
  });

  describe("requests that match nothing", () => {
    it("explains a filter that names nothing", () => {
      expect(search({ query: "select", interface: "IModelDocExtnsion" }).note).toContain("IModelDocExtension");
      expect(search({ query: "select", categories: ["sketching"] }).note).toContain("sketches");
      expect(search({ query: "zzzzqqqq" })).not.toHaveProperty("note");
    });

    it("rejects a blank query", () => {
      expect(tools.search_api({ query: "  " }).error).toBe("Invalid arguments");
    });

    it("ignores the case of docsets and categories", () => {
      expect(search({ query: "select", docset: "SWCONST", limit: 1 }).results).toHaveLength(1);
      expect(search({ query: "select", categories: ["Selections"], limit: 1 }).results).toHaveLength(1);
    });
  });

  it("reports paths relative to the data root", () => {
    const { results } = search({ query: "SelectByID2", limit: 5 });
    for (const { doc } of results) {
      expect(fs.existsSync(path.join(root, String(doc.path)))).toBe(true);
    }
  });

  it("advertises exactly the categories the corpus uses", () => {
    expect([...DOC_CATEGORIES]).toEqual(store.categories());
  });

  it.each([
    ["save file as pdf", "IModelDocExtension.SaveAs3"],
    ["suppress feature", "IFeature.SetSuppression2"],
    ["set custom property", "ICustomPropertyManager.Set2"],
    ["insert component into assembly", "IAssemblyDoc.AddComponent5"],
    ["get selected face", "ISelectionMgr.GetSelectedObject6"],
    ["interference detection", "IInterferenceDetectionMgr"],
  ])("ranks the usual member for the task %s in the top 10", (query, expected) => {
    expect(search({ query }).results.map(({ doc }) => doc.id)).toContain(expected);
  });
});

describe("validateArguments", () => {
  const schema = SolidWorksTools.definitions[0]!.inputSchema;

  it("rejects unknown arguments and points to the likely one", () => {
    expect(validateArguments(schema, { query: "x", interface_name: "IFeature" })).toEqual([
      "unknown argument 'interface_name' (did you mean 'interface'?)",
    ]);
    expect(validateArguments(schema, { query: "x", page: 2 })[0]).toContain("accepted: query");
  });
});
