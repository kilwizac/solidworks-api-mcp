import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { PUBLISHED } from "../server/render";
import type { EnumMemberIndex, ExampleEntry, GuideIndex, UsageIndex } from "../server/types";
import { asRecord, asStringList, getString, isExamplePage, resolveDataRoot } from "../server/util";

/**
 * Rebuilds the lookup files the server derives from the JSON pages:
 *
 * - `_enum_members.json`: enum -> member -> numeric value ("" when the docs omit it)
 * - `_examples.json`: every published example with its help page and the members it uses
 * - `_usages.json`: interface or enum -> the members that return it, take it or refer to it
 * - `_guides.json`: member, interface or enum -> the programming guides that refer to it
 *
 * Run `bun run build:indexes` after changing the corpus.
 */

function readJson(file: string): Record<string, unknown> {
  return asRecord(JSON.parse(fs.readFileSync(file, "utf8")));
}

const REFERENCE_DOCSETS = Object.keys(PUBLISHED);

function jsonFiles(directory: string): string[] {
  if (!fs.existsSync(directory)) {
    return [];
  }
  return fs
    .readdirSync(directory)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => path.join(directory, name));
}

export function buildEnumMembers(root: string): EnumMemberIndex {
  const index: EnumMemberIndex = {};
  for (const file of REFERENCE_DOCSETS.flatMap((docset) => jsonFiles(path.join(root, "json", docset, "enums")))) {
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

interface MemberPage {
  id: string;
  page: Record<string, unknown>;
}

/** Every page below `interfaces`, by id: `IFoo` for the interface or event itself, `IFoo.Bar` for its members. */
export function interfacePages(root: string): MemberPage[] {
  return REFERENCE_DOCSETS.flatMap((docset) => {
    const directory = path.join(root, "json", docset, "interfaces");
    const owners = fs.existsSync(directory) ? fs.readdirSync(directory).sort() : [];
    return owners.flatMap((owner) =>
      jsonFiles(path.join(directory, owner)).map((file) => {
        const member = path.basename(file, ".json");
        return { id: member === "_interface" ? owner : `${owner}.${member}`, page: readJson(file) };
      }),
    );
  });
}

/** The examples each page links to, turned around: which members each example uses. */
export function buildExamples(pages: readonly MemberPage[]): ExampleEntry[] {
  const examples = new Map<string, ExampleEntry>();
  for (const { id, page } of pages) {
    for (const entry of Array.isArray(page.examples) ? page.examples : []) {
      const { title, href } = asRecord(entry);
      // An example on the member's own page isn't one that others can share.
      if (typeof title !== "string" || !isExamplePage(href) || href.includes("~")) {
        continue;
      }
      // The same page is linked under slightly different titles and capitalizations.
      const key = href.toLowerCase();
      const docset = getString(asRecord(page.frontmatter).docset);
      const example = examples.get(key) ?? { title, page: href, ...(docset === "sldworksapi" ? {} : { docset }), members: [] };
      examples.set(key, example);
      if (id.includes(".") && !example.members.includes(id)) {
        example.members.push(id);
      }
    }
  }
  const byTitle = ({ title: left }: ExampleEntry, { title: right }: ExampleEntry): number =>
    left < right ? -1 : left > right ? 1 : 0;
  return [...examples.values()].sort(byTitle);
}

export function buildGuides(root: string): GuideIndex {
  const guides = new Map<string, string[]>();
  const directories = ["progguide", "swconst"].map((docset) => path.join(root, "json", docset, "patterns"));
  for (const file of directories.flatMap(jsonFiles)) {
    const page = readJson(file);
    for (const id of asStringList(page.members)) {
      guides.set(id, [...(guides.get(id) ?? []), getString(page.title)]);
    }
  }
  return Object.fromEntries([...guides].sort(([left], [right]) => (left < right ? -1 : 1)));
}

/** `Face2`, `Face2[]` and `IFace2` all name IFace2. */
function interfaceNamed(type: string, interfaces: ReadonlyMap<string, string>): string | undefined {
  const bare = type.replace(/^.*\./, "").replace(/[^\w].*$/, "").toLowerCase();
  return interfaces.get(`i${bare}`) ?? interfaces.get(bare);
}

/** Members returning an object whose type the pages tell only as a rule, and which types those are. */
function describedReturns(pages: ReadonlyMap<string, Record<string, unknown>>, name: string): string[] {
  const sources: string[] = [];
  const specific = getString(pages.get("IFeature.GetSpecificFeature2")?.remarks);
  if (new RegExp(`^\\s*(?:- |\\| )?${name}\\b(?!::)`, "m").test(specific)) {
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
 * (`GetFaces` has `IGetFaces`, which returns Face2). Most interface pages also list
 * their "Accessors": the members that give you one, or a collection of them.
 */
export function buildUsages(all: readonly MemberPage[], enumNames: readonly string[], examples: readonly ExampleEntry[]): UsageIndex {
  const interfaceNames = all.map(({ id }) => id).filter((id) => /^I[A-Z]\w*$/.test(id));
  const interfaces = new Map(interfaceNames.map((name) => [name.toLowerCase(), name] as const));
  const enums = new Map(enumNames.map((name) => [name.toLowerCase(), name] as const));
  const pages = new Map(all.flatMap(({ id, page }) => (id.includes(".") ? [[id, page] as const] : [])));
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

  for (const { id: name, page } of all) {
    if (/^I[A-Z]\w*$/.test(name)) {
      asStringList(page.accessors)
        .filter((id) => pages.has(id))
        .forEach((id) => record(name, "returns", id));
      describedReturns(pages, name).forEach((id) => record(name, "returns", id));
    } else if (!name.includes(".")) {
      // An event handler receives what its signature names.
      for (const { description } of (Array.isArray(page.parameters) ? page.parameters : []).map(asRecord)) {
        (getString(description).match(/\bsw\w+/g) ?? [])
          .flatMap((word) => enums.get(word.toLowerCase()) ?? [])
          .forEach((enumName) => record(enumName, "accepts", name));
      }
    }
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
  const root = resolveDataRoot(process.env.SW_API_DATA_ROOT);
  const write = (name: string, data: unknown): void =>
    fs.writeFileSync(path.join(root, name), `${JSON.stringify(data, null, 1)}\n`);
  const enums = buildEnumMembers(root);
  write("_enum_members.json", enums);
  const pages = interfacePages(root);
  const examples = buildExamples(pages);
  write("_examples.json", examples);
  write("_usages.json", buildUsages(pages, Object.keys(enums), examples));
  write("_guides.json", buildGuides(root));
}
