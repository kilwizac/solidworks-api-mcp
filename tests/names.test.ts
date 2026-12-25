import { describe, expect, it } from "vitest";

import { TOOL_DEFINITIONS } from "../server/definitions";
import { currentReplacements, isObsolete } from "../server/obsolete";
import { validateArguments } from "../server/schema";
import { suggestNames } from "../server/suggest";
import type { SearchDocument, ToolInputSchema } from "../server/types";

describe("isObsolete", () => {
  it("recognizes every way the docs say it", () => {
    expect(isObsolete("Obsolete as of SOLIDWORKS 2014 and later.")).toBe(true);
    expect(isObsolete("Not supported in SOLIDWORKS 2011 and later. Superseded by X.")).toBe(true);
    expect(isObsolete("Gets it. This method is obsolete and has not been superseded.")).toBe(true);
    expect(isObsolete("Gets whether the obsolete format is used.")).toBe(false);
  });
});

describe("currentReplacements", () => {
  const pages = new Map<string, SearchDocument>(
    Object.entries({
      "IApp.Open": "Obsolete. Superseded by IApp::Open2.",
      "IApp.Open2": "Obsolete. Superseded by IApp::Open3 and SketchManager::Open.",
      "IApp.Open3": "Opens it.",
      "ISketchManager.Open": "Opens a sketch.",
      "IApp.Close": "Obsolete. See IApp::Open3.",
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
    expect(replacements("IApp.Close")).toEqual(["IApp.Open3"]);
  });

  it("survives cycles, dead ends and typos in the documentation", () => {
    expect(replacements("IApp.Loop")).toEqual([]);
    expect(replacements("IApp.Gone")).toEqual([]);
    expect(replacements("IApp.Typo2")).toEqual(["IApp.Typo3"]);
  });
});

describe("suggestNames", () => {
  it("puts names that begin like the input before ones that are only similar", () => {
    const names = ["ISketch", "ISketchManager", "ISketchArc", "ISketcf"];
    expect(suggestNames("isketch", names)).toEqual(["ISketch", "ISketchArc", "ISketchManager", "ISketcf"]);
    expect(suggestNames("ISketchManagr", names)).toEqual(["ISketchManager"]);
    expect(suggestNames("isketch", names, 1)).toEqual(["ISketch"]);
  });

  it("suggests nothing for names that only share a beginning, or for none", () => {
    expect(suggestNames("abcdefgh", ["abcdexyz"])).toEqual([]);
    expect(suggestNames(" ", ["ISketch"])).toEqual([]);
  });
});

describe("validateArguments", () => {
  const schema: ToolInputSchema = {
    type: "object",
    properties: { query: { type: "string" }, deep: { type: "boolean" }, offset: { type: "integer", minimum: 0 } },
    required: ["query"],
    additionalProperties: false,
  };

  it("checks booleans, minimums and missing arguments", () => {
    expect(validateArguments(schema, { query: "x", deep: true, offset: 0 })).toEqual([]);
    expect(validateArguments(schema, { query: "x", deep: "true" })).toEqual(["deep must be a boolean"]);
    expect(validateArguments(schema, { query: "x", offset: -1 })).toEqual(["offset must be at least 0"]);
    expect(validateArguments(schema, { query: null })).toEqual(["query is required"]);
  });

  it("accepts null for what may be left out, in every tool", () => {
    for (const { name, inputSchema } of TOOL_DEFINITIONS) {
      const optional = Object.keys(inputSchema.properties).filter((key) => !inputSchema.required?.includes(key));
      const problems = validateArguments(inputSchema, Object.fromEntries(optional.map((key) => [key, null])));
      expect(problems, name).toEqual((inputSchema.required ?? []).map((key) => `${key} is required`));
    }
  });
});
