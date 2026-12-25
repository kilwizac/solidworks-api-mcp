import { SETTINGS_PAGE } from "../fetch_help";
import { cleanText, parse } from "./prose";
import { FUNCTIONAL_CATEGORIES, RELEASE_NOTES, type Source } from "./source";
import { idFromHref } from "./topic";

/** What a page doesn't say about itself: its categories, first release and settings pages. */

/** The documented spelling of an id, or undefined if there is no such page. */
type Known = (id: string | undefined) => string | undefined;

/** Part of a name -> category, for pages the help doesn't categorize itself. */
const CATEGORY_BY_NAME: ReadonlyArray<readonly [RegExp, string]> = [
  [/Assembly/, "assemblies"],
  [/Drawing/, "drawings"],
  [/Part(?!i|ner|y)/, "parts"],
  [/Sketch/, "sketches"],
  [/Feature/, "features"],
  [/Select/, "selections"],
  [/Dimension|Annotation/, "dimensions"],
  [/Body|Face|Edge|Vertex/, "geometry"],
  [/File|Save|Open|Import|Export/, "file-io"],
  [/View|User|Command/, "ui"],
];

/** Word in a heading of the Functional Categories page -> categories of the interfaces listed there. */
const CATEGORY_BY_HEADING: ReadonlyArray<readonly [RegExp, string[]]> = [
  [/application/i, ["core", "ui"]],
  [/annotation/i, ["dimensions"]],
  [/assembly/i, ["assemblies"]],
  [/drawing/i, ["drawings"]],
  [/enumeration/i, ["core"]],
  [/feature/i, ["features"]],
  [/sketch/i, ["sketches"]],
  [/user-?\s?interface/i, ["ui"]],
];

export function readCategories(source: Source, known: Known): Map<string, string[]> {
  const categories = new Map<string, string[]>();
  const topic = source.topic(FUNCTIONAL_CATEGORIES);
  const $ = parse(topic?.html ?? "");
  for (const heading of $("h4").toArray()) {
    const label = cleanText($(heading).text());
    const found = CATEGORY_BY_HEADING.find(([pattern]) => pattern.test(label))?.[1] ?? ["documents"];
    for (const link of $(heading).nextUntil("h4").find("a[href]").toArray()) {
      const id = known(idFromHref($(link).attr("href") ?? ""));
      if (id && !id.includes(".")) {
        categories.set(id, found);
      }
    }
  }
  return categories;
}

export function categoriesOf(categories: ReadonlyMap<string, string[]>, interfaceName: string, member = ""): string[] {
  const found = new Set(categories.get(interfaceName) ?? []);
  if (interfaceName === "ISldWorks" || interfaceName === "IModelDoc2") {
    found.add("core").add("documents");
  }
  for (const [pattern, category] of CATEGORY_BY_NAME) {
    if (pattern.test(`${interfaceName} ${member}`)) {
      found.add(category);
    }
  }
  return found.size > 0 ? [...found].sort() : ["documents"];
}

/** The release notes list what each service pack added: the only source for many members' first release. */
export function readReleaseNotes(source: Source, release: string, known: Known, ids: Iterable<string>): Map<string, string> {
  const introduced = new Map<string, string>();
  for (const page of [...source.pagesIn("releases"), RELEASE_NOTES]) {
    const year = /\d{4}$/.exec(page)?.[0] ?? release;
    const $ = parse(source.topic(page)?.html ?? "");
    let pack = "";
    let isNew = false;
    for (const element of $("h4, h5, h6, li").toArray()) {
      const text = cleanText($(element).text());
      if (element.name === "li") {
        const [, type, member] = /^([ID][A-Z]\w+)(?:::(\w+))?(?=\s*(?:$|\())/.exec(text) ?? [];
        const id = known(member ? `${type}.${member}` : type);
        if (isNew && pack && id && !introduced.has(id)) {
          introduced.set(id, `${year} SP${Number(pack)}`);
        }
        continue;
      }
      const found = /^Service Pack (\d+(?:\.\d+)?)/i.exec(text)?.[1];
      if (found) {
        pack = found;
        isNew = false;
      } else if (/^(?:New|Obsolete|Changed|End of)/i.test(text)) {
        isNew = /^New (?!and changed|functionality)/i.test(text);
      }
    }
  }
  // An interface is as old as its oldest member.
  const members = new Map<string, string[]>();
  for (const id of ids) {
    const [owner = "", member] = id.split(".");
    if (member) {
      members.set(owner, [...(members.get(owner) ?? []), id]);
    }
  }
  for (const [owner, owned] of members) {
    const releases = owned.map((id) => introduced.get(id));
    if (!introduced.has(owner) && releases.every((first) => first !== undefined)) {
      introduced.set(owner, releases.sort()[0] as string);
    }
  }
  return introduced;
}

/** The settings pages tell which enum member stands for which option; the enum pages only refer to them. */
export function readSettings(source: Source, guides: ReadonlyArray<{ page: string; title: string }>): Map<string, Set<string>> {
  const settings = new Map<string, Set<string>>();
  for (const { page, title } of guides.filter((guide) => SETTINGS_PAGE.test(guide.page))) {
    const text = parse(source.topic(page)?.html ?? "")("body").text();
    for (const [, name = "", member = ""] of text.matchAll(/\b(sw\w+_e)\s*\.\s*(sw\w+)/g)) {
      const key = `${name}.${member}`.toLowerCase();
      settings.set(key, new Set([...(settings.get(key) ?? []), title]));
    }
  }
  return settings;
}
