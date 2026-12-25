import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import type { EnumMemberIndex, ExampleEntry, UsageIndex } from "../server/types";
import { asRecord, asStringList, getString, isExamplePage, resolve_data_root } from "../server/util";

/**
 * Rebuilds the lookup files the server derives from the JSON pages:
 *
 * - `_enum_members.json`: enum -> member -> numeric value ("" when the docs omit it)
 * - `_examples.json`: every published example with its help page and the members it uses
 * - `_usages.json`: interface or enum -> the members that return it, take it or refer to it
 *
 * Run `bun run build:indexes` after changing the corpus.
 */

function readJson(file: string): Record<string, unknown> {
  return asRecord(JSON.parse(fs.readFileSync(file, "utf8")));
}

function jsonFiles(directory: string): string[] {
  return fs
    .readdirSync(directory)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => path.join(directory, name));
}

export function buildEnumMembers(root: string): EnumMemberIndex {
  const index: EnumMemberIndex = {};
  for (const file of jsonFiles(path.join(root, "json", "swconst", "enums"))) {
    const page = readJson(file);
    const members: Record<string, string> = {};
    for (const entry of Array.isArray(page.values) ? page.values : []) {
      const { member, value } = asRecord(entry);
      if (typeof member === "string") {
        members[member] = getString(value);
      }
    }
    index[getString(page.title)] = members;
  }
  return index;
}

export function buildExamples(root: string): ExampleEntry[] {
  const pages = new Map<string, string>();
  const interfaces = path.join(root, "json", "sldworksapi", "interfaces");
  for (const name of fs.readdirSync(interfaces).sort()) {
    for (const file of jsonFiles(path.join(interfaces, name))) {
      const { examples } = readJson(file);
      for (const entry of Array.isArray(examples) ? examples : []) {
        const { title, href } = asRecord(entry);
        if (typeof title === "string" && isExamplePage(href) && !pages.has(title)) {
          pages.set(title, href);
        }
      }
    }
  }

  const members = new Map<string, string[]>();
  let current: string[] | undefined;
  const index = readJson(path.join(root, "json", "sldworksapi", "patterns", "examples-index.json"));
  for (const line of asStringList(index.body)) {
    if (line.startsWith("## ")) {
      current = [];
      members.set(line.slice(3).trim(), current);
      continue;
    }
    const member = /^- `([^`]+)`/.exec(line)?.[1];
    if (member) {
      current?.push(member);
    }
  }

  const examples: ExampleEntry[] = [];
  for (const [title, used] of members) {
    const page = pages.get(title);
    if (page) {
      examples.push({ title, page, members: used });
    }
  }
  return examples;
}

/** `Face2`, `Face2[]` and `IFace2` all name IFace2. */
function interfaceNamed(type: string, interfaces: ReadonlyMap<string, string>): string | undefined {
  const bare = type.replace(/^.*\./, "").replace(/[^\w].*$/, "").toLowerCase();
  return interfaces.get(`i${bare}`) ?? interfaces.get(bare);
}

/** Members returning an object whose type only their prose tells, and which types those are. */
function describedReturns(pages: ReadonlyMap<string, Record<string, unknown>>, name: string): string[] {
  const sources: string[] = [];
  // "This method gets these interfaces to a corresponding selected feature:", then one per line.
  const specific = getString(pages.get("IFeature.GetSpecificFeature2")?.remarks).split("\n");
  if (specific.some((line) => line.trim() === name)) {
    sources.push("IFeature.GetSpecificFeature2");
  }
  if (/FeatureData\d*$/.test(name)) {
    sources.push("IFeature.GetDefinition");
    if (name.endsWith("MateFeatureData")) {
      sources.push("IAssemblyDoc.CreateMateData");
    }
  }
  if (name === "IExportPdfData") {
    sources.push("ISldWorks.GetExportFileData");
  }
  if (name === "IImportIgesData" || name === "IImportDxfDwgData") {
    sources.push("ISldWorks.GetImportFileData");
  }
  return sources.filter((id) => pages.has(id));
}

/**
 * Finds how the pages refer to each interface and enum. Signatures often say no
 * more than System.Object; the type is then taken from the description
 * ("Array of IParagraphs") or from the latest version of the member's typed twin
 * (`GetFaces` has `IGetFaces`, which returns Face2).
 */
export function buildUsages(root: string, examples: readonly ExampleEntry[]): UsageIndex {
  const directory = path.join(root, "json", "sldworksapi", "interfaces");
  const interfaceNames = fs.readdirSync(directory).filter((name) => /^I[A-Z]/.test(name));
  const interfaces = new Map(interfaceNames.map((name) => [name.toLowerCase(), name] as const));
  const enums = new Map(
    jsonFiles(path.join(root, "json", "swconst", "enums"))
      .map((file) => path.basename(file, ".json"))
      .map((name) => [name.toLowerCase(), name] as const),
  );

  const pages = new Map<string, Record<string, unknown>>();
  for (const owner of interfaceNames) {
    for (const file of jsonFiles(path.join(directory, owner))) {
      const member = path.basename(file, ".json");
      if (member !== "_interface") {
        pages.set(`${owner}.${member}`, readJson(file));
      }
    }
  }
  const returnType = (page: Record<string, unknown> | undefined): string =>
    getString(asRecord(page?.frontmatter).returns);
  // `IFoo::Bar` refers to a member, not to an IFoo object.
  const inProse = (text: string): string[] =>
    (text.match(/\bI[A-Z]\w+\b(?!::|\.\w)/g) ?? []).flatMap((name) => interfaces.get(name.toLowerCase()) ?? []);
  const typeOrProse = (type: string, text: string): string[] => {
    const typed = interfaceNamed(type, interfaces);
    return typed ? [typed] : type.startsWith("System.Object") ? inProse(text) : [];
  };

  const twinType = (id: string): string | undefined => {
    const twin = id.replace(".", ".I");
    const versions = ["", ...Array.from({ length: 9 }, (_, index) => String(index + 2))];
    return versions
      .map((version) => interfaceNamed(returnType(pages.get(twin + version)), interfaces))
      .findLast((type) => type !== undefined);
  };

  const usages = new Map<string, { returns: Set<string>; accepts: Set<string>; mentions: Set<string> }>();
  const record = (name: string, role: "returns" | "accepts" | "mentions", id: string): void => {
    let entry = usages.get(name);
    if (!entry) {
      entry = { returns: new Set(), accepts: new Set(), mentions: new Set() };
      usages.set(name, entry);
    }
    entry[role].add(id);
  };

  for (const [id, page] of pages) {
    const parameters = (Array.isArray(page.parameters) ? page.parameters : []).map(asRecord);
    const returned = typeOrProse(returnType(page), getString(page.returns));
    if (returned.length === 0 && returnType(page).startsWith("System.Object")) {
      const twin = twinType(id);
      returned.push(...(twin ? [twin] : []));
    }
    returned.forEach((name) => record(name, "returns", id));
    for (const { type, description } of parameters) {
      typeOrProse(getString(type), getString(description)).forEach((name) => record(name, "accepts", id));
    }

    const enumsIn = (...texts: unknown[]): string[] =>
      (texts.map(getString).join("\n").match(/\bsw\w+/g) ?? []).flatMap((name) => enums.get(name.toLowerCase()) ?? []);
    enumsIn(...parameters.map(({ description }) => description)).forEach((name) => record(name, "accepts", id));
    enumsIn(page.returns).forEach((name) => record(name, "returns", id));
    const mentioned = [page.description, page.returns, page.remarks].map(getString).join("\n");
    [...enumsIn(mentioned), ...inProse(mentioned)]
      .filter((name) => !id.startsWith(`${name}.`))
      .forEach((name) => record(name, "mentions", id));
  }

  for (const name of interfaceNames) {
    describedReturns(pages, name).forEach((id) => record(name, "returns", id));
  }

  // The members people use most come first.
  const popularity = new Map<string, number>();
  for (const member of examples.flatMap(({ members }) => members)) {
    popularity.set(member, (popularity.get(member) ?? 0) + 1);
  }
  const ordered = (ids: Iterable<string>): string[] =>
    [...ids].sort(
      (left, right) =>
        (popularity.get(right) ?? 0) - (popularity.get(left) ?? 0) || (left < right ? -1 : left > right ? 1 : 0),
    );
  return Object.fromEntries(
    [...usages]
      .sort(([left], [right]) => (left < right ? -1 : 1))
      .map(([name, { returns, accepts, mentions }]) => {
        const others = ordered(mentions).filter((id) => !returns.has(id) && !accepts.has(id));
        return [
          name,
          {
            ...(returns.size > 0 ? { returns: ordered(returns) } : {}),
            ...(accepts.size > 0 ? { accepts: ordered(accepts) } : {}),
            ...(others.length > 0 ? { mentions: others } : {}),
          },
        ];
      }),
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve_data_root(process.env.SW_API_DATA_ROOT);
  const write = (name: string, data: unknown): void =>
    fs.writeFileSync(path.join(root, name), `${JSON.stringify(data, null, 1)}\n`);
  write("_enum_members.json", buildEnumMembers(root));
  const examples = buildExamples(root);
  write("_examples.json", examples);
  write("_usages.json", buildUsages(root, examples));
}
