import fs from "node:fs";

import { describe, expect, it } from "vitest";

import { analyze, SearchEngine, stem } from "../server/search";
import { DataStore } from "../server/store";
import type { SearchDocument } from "../server/types";
import { corpusRoot } from "./helpers";

describe("stem", () => {
  it("folds plurals, -ing, -ed and a trailing e together", () => {
    for (const word of ["feature", "features"]) {
      expect(stem(word)).toBe("featur");
    }
    for (const word of ["create", "creates", "created", "creating"]) {
      expect(stem(word)).toBe("creat");
    }
    expect(stem("extruded")).toBe(stem("extrude"));
    expect(stem("bodies")).toBe("body");
    expect(stem("sketches")).toBe("sketch");
  });

  it("leaves short words, words ending in ss/us/is, and alphanumerics alone", () => {
    expect(stem("drawings")).toBe("drawing");
    for (const word of ["id", "ids", "mass", "status", "analysis", "id2", "3d"]) {
      expect(stem(word)).toBe(word);
    }
  });
});

describe("analyze", () => {
  it("splits identifiers on case and digit boundaries and keeps the whole name", () => {
    expect(analyze("SelectByID2")).toEqual(["#selectbyid2", "select", "id", "2"]);
    expect(analyze("IModelDocExtension")).toEqual([
      "#imodeldocextension",
      "model",
      "doc",
      "extension",
    ]);
    expect(analyze("swCommands_e")).toEqual(["#swcommands", "sw", "command"]);
  });

  it("drops stopwords and stems plain words", () => {
    expect(analyze("how do I create an extrusion feature")).toEqual(["creat", "extrusion", "featur"]);
  });

  it("splits on punctuation", () => {
    expect(analyze("get_feature-data!")).toEqual(["get", "featur", "data"]);
    expect(analyze("123 456")).toEqual(["123", "456"]);
  });

  it("can keep stopwords", () => {
    expect(analyze("how to", true)).toEqual(["how", "to"]);
  });

  it("returns nothing for empty input", () => {
    expect(analyze("")).toEqual([]);
    expect(analyze(undefined)).toEqual([]);
    expect(analyze(null)).toEqual([]);
  });
});

function doc(fields: Partial<SearchDocument> & { title: string }): SearchDocument {
  return {
    summary: "",
    keywords: [],
    categories: [],
    interface: "",
    type: "method",
    docset: "sldworksapi",
    parameters: [],
    ...fields,
  };
}

const CORPUS: SearchDocument[] = [
  doc({
    title: "SelectByID2",
    interface: "IModelDocExtension",
    summary: "Selects the specified entity.",
    categories: ["selections"],
  }),
  doc({
    title: "SelectByID",
    interface: "IModelDoc2",
    summary: "Selects the specified entity by name.",
    categories: ["selections"],
  }),
  doc({
    title: "FeatureExtrusion3",
    interface: "IFeatureManager",
    summary: "Creates an extrusion feature.",
    categories: ["features"],
  }),
  doc({
    title: "CreateFeatureMgrWindow",
    interface: "IModelViewManager",
    summary: "Creates a window for the feature manager.",
  }),
  doc({ title: "SaveAs3", interface: "IModelDocExtension", summary: "Saves the document." }),
  doc({ title: "SaveToFile", interface: "IModelDocExtension", summary: "Writes to a file." }),
  doc({ title: "ISketch", type: "interface", summary: "Sketch object." }),
  doc({ title: "Sketch", interface: "ISketchRegion", type: "property", summary: "Gets the sketch." }),
  doc({ title: "Sketch", interface: "ISketchContour", type: "property", summary: "Gets the sketch." }),
  doc({
    title: "swSelectType_e",
    type: "enum",
    docset: "swconst",
    summary: "Selection types.",
    categories: ["constants"],
  }),
];

function ids(results: Array<{ doc: SearchDocument }>): string[] {
  return results.map(({ doc: hit }) =>
    hit.interface ? `${hit.interface}.${hit.title}` : String(hit.title),
  );
}

describe("SearchEngine", () => {
  const engine = new SearchEngine(CORPUS);

  it("ranks an exact API name first", () => {
    expect(ids(engine.search("SelectByID2"))[0]).toBe("IModelDocExtension.SelectByID2");
    expect(ids(engine.search("IModelDocExtension.SelectByID2"))[0]).toBe(
      "IModelDocExtension.SelectByID2",
    );
    expect(ids(engine.search("imodeldocextension selectbyid2"))[0]).toBe(
      "IModelDocExtension.SelectByID2",
    );
  });

  it("matches names typed in lowercase", () => {
    expect(ids(engine.search("selectbyid2"))[0]).toBe("IModelDocExtension.SelectByID2");
  });

  it("ignores filler words in natural-language queries", () => {
    expect(ids(engine.search("how do I create an extrusion feature"))[0]).toBe(
      "IFeatureManager.FeatureExtrusion3",
    );
  });

  it("matches word variants and prefixes", () => {
    expect(ids(engine.search("extruding features"))).toContain("IFeatureManager.FeatureExtrusion3");
    expect(ids(engine.search("extrus"))).toContain("IFeatureManager.FeatureExtrusion3");
  });

  it("joins stopwords back into identifiers", () => {
    expect(ids(engine.search("save as"))[0]).toBe("IModelDocExtension.SaveAs3");
  });

  it("uses domain synonyms", () => {
    expect(ids(engine.search("export file"))).toContain("IModelDocExtension.SaveToFile");
    expect(ids(engine.search("extrude"))).toContain("IFeatureManager.FeatureExtrusion3");
  });

  it("sends a single-word concept to its interface page", () => {
    expect(ids(engine.search("sketch"))[0]).toBe("ISketch");
  });

  it("ranks current members above obsolete ones", () => {
    const versions = new SearchEngine([
      doc({ title: "OpenDoc", interface: "ISldWorks", summary: "Obsolete. Superseded by ISldWorks::OpenDoc6." }),
      doc({ title: "OpenDoc6", interface: "ISldWorks", summary: "Opens an existing document." }),
      doc({ title: "OpenDoc6", interface: "IOld", summary: "Obsolete. Superseded by ISldWorks::OpenDoc6." }),
    ]);
    expect(ids(versions.search("open document"))[0]).toBe("ISldWorks.OpenDoc6");
    // Exact name matches stay on top, the current one first.
    expect(ids(versions.search("OpenDoc6"))).toEqual(["ISldWorks.OpenDoc6", "IOld.OpenDoc6", "ISldWorks.OpenDoc"]);
    expect(ids(versions.search("OpenDoc"))[0]).toBe("ISldWorks.OpenDoc");
  });

  it("matches numbered versions of an identifier", () => {
    const versions = new SearchEngine([
      doc({ title: "FeatureExtrusion3", interface: "IFeatureManager" }),
      doc({ title: "FeatureExtrusionThin", interface: "IFeatureManager" }),
    ]);
    expect(ids(versions.search("FeatureExtrusion"))[0]).toBe("IFeatureManager.FeatureExtrusion3");
  });

  it("treats a name with underscores as one exact name", () => {
    const enums = new SearchEngine([
      doc({ title: "swSelectType_e", type: "enum", docset: "swconst", summary: "Selection types." }),
      doc({
        title: "swSelectTypeEx_e",
        type: "enum",
        docset: "swconst",
        summary: "Select type select type select type.",
      }),
    ]);
    expect(ids(enums.search("swselecttype_e"))[0]).toBe("swSelectType_e");
    expect(ids(enums.search("swSelectType_e"))[0]).toBe("swSelectType_e");
  });

  it("does not boost names shared by many members", () => {
    const score = (count: number) => {
      const shared = new SearchEngine([
        ...Array.from({ length: count }, (_, index) => doc({ title: "Name", interface: `I${index}` })),
        doc({ title: "Rename", interface: "IOther", summary: "name name name" }),
      ]);
      return shared.search("name").find((hit) => hit.doc.title === "Name")?.score ?? 0;
    };
    expect(score(8)).toBeGreaterThan(score(9) + 5);
  });

  it("puts a member before its twin for C++, and settings pages last unless asked for", () => {
    const first = (docs: SearchDocument[], query: string) => new SearchEngine(docs).search(query)[0]?.doc.title;
    const twins = ["IGetFaces", "GetFaces"].map((title) => doc({ title, interface: "IFace", summary: "Gets faces." }));
    expect(first(twins, "gets faces")).toBe("GetFaces");
    const guides = [
      doc({ title: "Widget A", type: "pattern", docset: "swconst", summary: "widget" }),
      doc({ title: "Widget B", type: "pattern", docset: "progguide", summary: "widget" }),
    ];
    expect(first(guides, "widget")).toBe("Widget B");
    expect(first(guides, "widget options")).toBe("Widget A");
  });

  it("answers a question for an action with the member that does it", () => {
    const manager = new SearchEngine([
      doc({ title: "ICustomPropertyManager", type: "interface" }),
      doc({ title: "Add3", interface: "ICustomPropertyManager", summary: "Adds a custom property. Add custom property manager." }),
    ]);
    expect(ids(manager.search("add custom property manager"))[0]).toBe("ICustomPropertyManager.Add3");
    expect(ids(manager.search("custom property manager"))[0]).toBe("ICustomPropertyManager");
  });

  it("applies docset, type, interface and category filters", () => {
    expect(ids(engine.search("select", { docset: "swconst" }))).toEqual(["swSelectType_e"]);
    expect(ids(engine.search("select", { docType: "method" }))).not.toContain("swSelectType_e");
    expect(
      ids(engine.search("selectbyid", { interfaceName: "imodeldoc2" })),
    ).toEqual(["IModelDoc2.SelectByID"]);
    expect(ids(engine.search("select", { categories: ["selections", "constants"] }))).toEqual([]);
    expect(ids(engine.search("select", { categories: ["constants"] }))).toEqual(["swSelectType_e"]);
  });

  it("applies filters to exact-name boosts too", () => {
    expect(ids(engine.search("SelectByID2", { docType: "interface" }))).not.toContain(
      "IModelDocExtension.SelectByID2",
    );
    expect(ids(engine.search("SelectByID2", { docset: "swconst" }))).not.toContain(
      "IModelDocExtension.SelectByID2",
    );
  });

  it("returns scores in descending order, the same ones every time", () => {
    const hits = engine.search("select");
    expect(hits.length).toBeGreaterThan(1);
    expect(hits.map(({ score }) => score)).toEqual(hits.map(({ score }) => score).sort((left, right) => right - left));
    expect(engine.search("select")).toEqual(hits);
  });

  it("handles empty, stopword-only and unmatched queries", () => {
    expect(engine.search("")).toEqual([]);
    expect(engine.search("   ")).toEqual([]);
    expect(engine.search("zzzzqqqq")).toEqual([]);
    expect(() => engine.search("how to")).not.toThrow();
  });

  it("copes with an empty corpus and sparse documents", () => {
    expect(new SearchEngine([]).search("anything")).toEqual([]);
    expect(new SearchEngine([{}]).search("anything")).toEqual([]);
  });
});

describe("ranking on the real corpus", () => {
  const store = new DataStore(corpusRoot);
  const top = (query: string, count: number) => store.search(query).slice(0, count).map(({ doc: hit }) => String(hit.id));

  it("builds the index and answers queries quickly", () => {
    const started = performance.now();
    store.search("warm up");
    const built = performance.now();
    store.search("select by id");
    expect(built - started).toBeLessThan(10_000);
    expect(performance.now() - built).toBeLessThan(2_000);
  });

  it.each([
    ["SelectByID2", 1, "IModelDocExtension.SelectByID2"],
    ["IModelDocExtension.SelectByID2", 1, "IModelDocExtension.SelectByID2"],
    ["IModelDocExtension SaveAs3", 1, "IModelDocExtension.SaveAs3"],
    ["swSelectType_e", 1, "swSelectType_e"],
    ["getfeatures", 3, "IFeatureManager.GetFeatures"],
    ["sketch", 1, "ISketch"],
    ["body", 2, "IBody2"],
    ["rebuild", 3, "IModelDoc2.Rebuild"],
    ["select by id", 6, "IModelDocExtension.SelectByID2"],
    ["how do I create an extrusion feature", 3, "IFeatureManager.FeatureExtrusion3"],
    ["insert a revolve feature", 5, "IFeatureManager.FeatureRevolve2"],
    ["open a document", 8, "ISldWorks.OpenDoc6"],
    ["create mate", 1, "IAssemblyDoc.CreateMate"],
    ["custom properties", 3, "ICustomPropertyManager"],
    ["insert sketch", 3, "ISketchManager.InsertSketch"],
    ["create sketch line", 3, "ISketchManager.CreateLine"],
    ["hide a component", 1, "IModelDoc2.HideComponent2"],
    ["save as", 1, "IModelDocExtension.SaveAs3"],
    ["swselecttype_e", 1, "swSelectType_e"],
    ["FeatureExtrusion", 5, "IFeatureManager.FeatureExtrusion3"],
    ["save file as pdf", 10, "IModelDocExtension.SaveAs3"],
    ["suppress feature", 10, "IFeature.SetSuppression2"],
    ["set custom property", 10, "ICustomPropertyManager.Set2"],
    ["insert component into assembly", 10, "IAssemblyDoc.AddComponent5"],
    ["get selected face", 10, "ISelectionMgr.GetSelectedObject6"],
    ["interference detection", 10, "IInterferenceDetectionMgr"],
  ])("%s -> top %i includes %s", (query, count, expected) => {
    expect(top(query, count)).toContain(expected);
  });

  it("answers most everyday questions within five hits", () => {
    // Questions as people ask them, with every page that would be a good answer.
    // When tuning the ranking, compare these counts before and after.
    const questions = Object.entries(
      JSON.parse(fs.readFileSync(new URL("./fixtures/search-questions.json", import.meta.url), "utf8")) as Record<
        string,
        string[]
      >,
    );
    const answered = (count: number) =>
      questions.filter(([query, answers]) => top(query, count).some((id) => answers.includes(id))).length;
    expect(questions.flatMap(([, answers]) => answers).filter((id) => !store.page(id))).toEqual([]);
    expect(answered(1) / questions.length).toBeGreaterThanOrEqual(0.6);
    expect(answered(5) / questions.length).toBeGreaterThanOrEqual(0.84);
  });

  it.each([
    ["how do I get the sketch manager", "ISketchManager"],
    ["custom property manager", "ICustomPropertyManager"],
    ["selection manager", "ISelectionMgr"],
  ])("finds the interface named in words by %s", (query, expected) => {
    expect(top(query, 1)).toEqual([expected]);
  });

  it("leads from an obsolete name to the member that replaced it", () => {
    expect(top("add mate", 5)).toContain("IAssemblyDoc.CreateMate");
  });

  it("respects filters", () => {
    const constants = store.search("select", { docset: "swconst" });
    expect(constants.length).toBeGreaterThan(0);
    expect(constants.filter(({ doc: hit }) => hit.docset !== "swconst")).toEqual([]);
    const members = store.search("open", { interfaceName: "ISldWorks", docType: "method" });
    expect(members.length).toBeGreaterThan(0);
    expect(members.filter(({ doc: hit }) => hit.interface !== "ISldWorks")).toEqual([]);
  });
});
