import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import corrections from "../scripts/convert/enum_corrections.json" with { type: "json" };
import refParameters from "../scripts/convert/ref_parameters.json" with { type: "json" };
import { DataStore, SolidWorksTools, resolve_data_root } from "../server/solidworks_mcp_server";

const root = resolve_data_root(undefined);

describe.skipIf(!fs.existsSync(root))("the corpus", () => {
  const tools = new SolidWorksTools(new DataStore(root));
  const enums = fs.globSync("json/*/enums/*.json", { cwd: root }).map((file) => ({
    name: path.basename(file, ".json"),
    values: JSON.parse(fs.readFileSync(path.join(root, file), "utf8")).values as Array<{
      member: string;
      value: string;
      description: string;
    }>,
  }));

  it("has the numbers of the type library where the help pages get them wrong", () => {
    const stated = new Map(enums.flatMap(({ name, values }) => values.map(({ member, value }) => [`${name}.${member}`, value])));
    const wrong = Object.entries(corrections as unknown as Record<string, Record<string, [string, string]>>).flatMap(
      ([name, members]) =>
        Object.entries(members).filter(([member, [, correct]]) => stated.get(`${name}.${member}`) !== correct),
    );
    expect(wrong).toEqual([]);
  });

  it("passes by reference what the type library does", () => {
    const wrong = Object.entries(refParameters).flatMap(([id, names]) => {
      const content = String(tools.get_page({ id }).content);
      return names.filter((name) => !new RegExp(`\\bref \\S+ ${name}[,)]`).test(content)).map((name) => `${id} ${name}`);
    });
    expect(wrong).toEqual([]);
  });

  it("gives enum values as whole numbers or not at all", () => {
    const odd = enums.flatMap(({ values }) => values.filter(({ value }) => !/^(-?\d+)?$/.test(value)));
    expect(odd).toEqual([]);
  });

  it("states the same enum values in both formats, but for line breaks in descriptions", () => {
    for (const { name } of enums) {
      const read = (format: string) =>
        (tools.get_enum_values({ enum: name, limit: 5000, format }).values as Array<{ description: string }>).map(
          (value) => ({ ...value, description: value.description.replace(/\s+/g, " ") }),
        );
      expect(read("markdown"), name).toEqual(read("json"));
    }
  });

  it("has no two files that are one on Windows and macOS", () => {
    const files = fs.readdirSync(root, { recursive: true }).map((file) => String(file).toLowerCase());
    const seen = new Set<string>();
    expect(files.filter((file) => seen.size === seen.add(file).size)).toEqual([]);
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
