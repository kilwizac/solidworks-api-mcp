import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { repairEntry } from "../scripts/repair_enums";
import { DataStore, SolidWorksTools, resolve_data_root } from "../server/solidworks_mcp_server";

const root = resolve_data_root(undefined);

describe("repairEntry", () => {
  const repair = (value: string, description: string, enumName = "swAny_e", member = "swAny") =>
    repairEntry(enumName, { member, value, description });

  it("recovers hexadecimal values that were cut off at the x", () => {
    expect(repair("0", "x2000; Opens it")).toMatchObject({ value: "8192", description: "Opens it" });
    expect(repair("0", "x4 or 4")).toMatchObject({ value: "4", description: "" });
    expect(repair("0", "x1004 or 4100 = Bitmask")).toMatchObject({ value: "4100", description: "Bitmask" });
  });

  it("trusts the hexadecimal number where the two disagree", () => {
    expect(repair("10", "or 0x10")).toMatchObject({ value: "16", description: "" });
    expect(repair("8", "or 0x8; Not checked")).toMatchObject({ value: "8", description: "Not checked" });
  });

  it("leaves ordinary entries alone, apart from stray separators", () => {
    expect(repair("1", "= Family member")).toMatchObject({ value: "1", description: "Family member" });
    expect(repair("0", "xCAD document")).toMatchObject({ value: "0", description: "xCAD document" });
    expect(repair("", "Not used.")).toMatchObject({ value: "", description: "Not used." });
  });

  it("corrects published numbers that differ from the type library, once", () => {
    const fixed = repair("1", "", "swHemPositionTypes_e", "swHemPositionTypeInside");
    expect(fixed.value).toBe("0");
    expect(fixed.description).toContain("The help page says 1");
    expect(repairEntry("swHemPositionTypes_e", fixed)).toEqual(fixed);
  });
});

describe.skipIf(!fs.existsSync(root))("the corpus", () => {
  const tools = new SolidWorksTools(new DataStore(root));
  const enumDirectory = path.join(root, "json", "swconst", "enums");
  const enums = fs.readdirSync(enumDirectory).map((name) => ({
    name: name.slice(0, -".json".length),
    values: JSON.parse(fs.readFileSync(path.join(enumDirectory, name), "utf8")).values as Array<{
      member: string;
      value: string;
      description: string;
    }>,
  }));

  it("has only repaired enum pages", () => {
    const damaged = enums.flatMap(({ name, values }) =>
      values.filter((entry) => JSON.stringify(repairEntry(name, entry)) !== JSON.stringify(entry)),
    );
    expect(damaged).toEqual([]);
  });

  it("gives enum values as whole numbers or not at all", () => {
    const odd = enums.flatMap(({ values }) => values.filter(({ value }) => !/^(-?\d+)?$/.test(value)));
    expect(odd).toEqual([]);
  });

  it("states the same enum values in both formats", () => {
    for (const { name } of enums) {
      const read = (format: string) =>
        tools.get_enum_values({ enum: name, limit: 1000, format }).values;
      expect(read("markdown"), name).toEqual(read("json"));
    }
  });

  it("has the option flags of GetOpenFileName2", () => {
    const { values } = tools.get_enum_values({ enum: "swGetOpenFileNameOptions_e" });
    expect(values).toContainEqual({
      member: "swGetOpenFileNameOptions_ReadOnly",
      value: "2",
      description: "Opens the document read only",
    });
  });
});
