import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { buildEnumMembers, buildExamples, buildGuides, buildUsages, interfacePages } from "../scripts/build_derived_indexes";
import corrections from "../scripts/convert/enum_corrections.json" with { type: "json" };
import refParameters from "../scripts/convert/ref_parameters.json" with { type: "json" };
import { DOC_CATEGORIES } from "../server/definitions";
import { DataStore } from "../server/store";
import { SolidWorksTools } from "../server/tools";
import { loadJson } from "../server/util";
import { corpusRoot } from "./helpers";

/** What the pages of this repository must hold, whatever release they are converted from. */

const store = new DataStore(corpusRoot);
const tools = new SolidWorksTools(store);
const files = (fs.readdirSync(corpusRoot, { recursive: true }) as string[]).map((file) => file.replaceAll(path.sep, "/"));
const enums = files
  .filter((file) => /^json\/\w+\/enums\/.*\.json$/.test(file))
  .map((file) => ({
    name: path.posix.basename(file, ".json"),
    values: (loadJson(path.join(corpusRoot, file)) as { values: Array<{ member: string; value: string; description: string }> }).values,
  }));

describe("the indexes", () => {
  it("lead to a page in both formats, and to every page", () => {
    const missing = store.pageIds().filter((id) => {
      const page = store.page(id);
      const twin = page && store.pagePath(String(page.doc.docset), String(page.doc.path), "json");
      return !page || !fs.existsSync(page.path) || !twin || !fs.existsSync(twin);
    });
    expect(missing).toEqual([]);
    const pages = files.filter((file) => file.endsWith(".md"));
    expect(pages.length).toBeGreaterThan(15_000);
    expect(pages).toHaveLength(store.pageIds().length);
  });

  it("list every interface and enum", () => {
    const catalog = store.catalog();
    const unlisted = store.pageIds().filter((id) => {
      const { type, docset } = store.page(id)?.doc ?? {};
      return (type === "interface" && !catalog.findInterface(String(docset), id)) || (type === "enum" && !catalog.findEnum(String(docset), id));
    });
    expect(unlisted).toEqual([]);
  });

  it("that are derived match the pages", { timeout: 60_000 }, () => {
    const read = (name: string): unknown => loadJson(path.join(corpusRoot, name));
    const members = buildEnumMembers(corpusRoot);
    expect(read("_enum_members.json")).toEqual(members);
    const pages = interfacePages(corpusRoot);
    const examples = buildExamples(pages);
    expect(read("_examples.json")).toEqual(examples);
    expect(read("_usages.json")).toEqual(buildUsages(pages, Object.keys(members), examples));
    expect(read("_guides.json")).toEqual(buildGuides(corpusRoot));
  });

  it("use exactly the categories that search advertises", () => {
    expect([...DOC_CATEGORIES]).toEqual(store.categories());
  });
});

describe("the pages", () => {
  it("have no sentence broken at a link and no leftover markup", { timeout: 60_000 }, () => {
    const damaged = files
      .filter((file) => /^json\/(?:sldworksapi|swpublished)\/interfaces\/.*\.json$/.test(file))
      .filter((file) => {
        const { remarks = "", description } = loadJson(path.join(corpusRoot, file)) as Record<string, string>;
        const text = `${description}\n\n${remarks}`.replace(/```[\s\S]*?```/g, "");
        return /[^.]\n[,;)]|\w [,;](?:\s|$)|&(?:nbsp|amp|lt|gt|quot);|<\/|ms-xhelp|Copy Code/.test(text);
      });
    expect(damaged).toEqual([]);
  });

  it("are served without front matter", () => {
    for (const id of ["ISketch", "ISketch.GetArcs", "swSelectType_e", "Units"]) {
      expect(tools.getPage({ id }).content).toMatch(/^# /);
    }
  });

  it("have no two files that are one on Windows and macOS", () => {
    expect(new Set(files.map((file) => file.toLowerCase())).size).toBe(files.length);
  });
});

describe("enum values", () => {
  type Corrections = Record<string, Record<string, [published: string, correct: string]>>;
  const entries = new Map(enums.flatMap(({ name, values }) => values.map((entry) => [`${name}.${entry.member}`, entry] as const)));

  it("are whole numbers or left out", () => {
    const odd = enums.flatMap(({ values }) => values.filter(({ value }) => !/^(-?\d+)?$/.test(value)));
    expect(odd).toEqual([]);
  });

  it("are those of the type library where the help is wrong, and the page says so", () => {
    const wrong = Object.entries(corrections as unknown as Corrections).flatMap(([name, members]) =>
      Object.entries(members)
        .filter(([member, [published, correct]]) => {
          const entry = entries.get(`${name}.${member}`);
          return entry?.value !== correct || !entry.description.includes(`The help page says ${published};`);
        })
        .map(([member]) => `${name}.${member}`),
    );
    expect(wrong).toEqual([]);
  });

  it("are marked where the help gives two that disagree", () => {
    const marked = [...entries.values()].filter(({ description }) => /The help page says \d+ or 0x/.test(description));
    expect(marked).toHaveLength(11);
  });

  it("are the same in both formats", () => {
    const differing = enums.filter(({ name, values }) => {
      const section = String(fs.readFileSync(store.page(name)!.path, "utf8")).replaceAll("\r\n", "\n").split("\n## Values\n")[1] ?? "";
      const rows = section.split("\n## ")[0]!.split("\n").filter((line) => line.startsWith("| ")).slice(1);
      const flat = (text: string) => text.replace(/\\\|/g, "|").replace(/\s+/g, " ").trim();
      const stated = rows.map((row) => row.slice(1, -1).split(/(?<!\\)\|/).map(flat).join("|").replaceAll("`", ""));
      return stated.join("\n") !== values.map(({ member, value, description }) => [member, value, flat(description).replaceAll("`", "")].join("|")).join("\n");
    });
    expect(differing.map(({ name }) => name)).toEqual([]);
  });

  it("hold the option flags of GetOpenFileName2", () => {
    expect(entries.get("swGetOpenFileNameOptions_e.swGetOpenFileNameOptions_ReadOnly")).toEqual({
      member: "swGetOpenFileNameOptions_ReadOnly",
      value: "2",
      description: "Opens the document read only",
    });
  });
});

describe("signatures", () => {
  it("pass by reference what the type library does, and say where the help page doesn't", () => {
    const wrong = Object.entries(refParameters).flatMap(([id, names]) => {
      const content = String(tools.getPage({ id }).content);
      const note = /^The help page gives (.*) as `out`; the SOLIDWORKS type library defines `ref`\.$/m.exec(content)?.[1] ?? "";
      return names
        .filter((name) => !new RegExp(`\\bref \\S+ ${name}[,)]`).test(content) || !note.includes(`\`${name}\``))
        .map((name) => `${id} ${name}`);
    });
    expect(wrong).toEqual([]);
    expect(tools.lookupMethod({ interface: "ISldWorks", member: "OpenDoc6", format: "json" }).data).toMatchObject({
      signature: expect.stringContaining("ref System.Int32 Errors, ref System.Int32 Warnings"),
      signature_note: "The help page gives `Errors` and `Warnings` as `out`; the SOLIDWORKS type library defines `ref`.",
    });
    expect(tools.getPage({ id: "ICustomPropertyManager.Get6" }).content).toContain("out System.String ValOut");
  });
});
