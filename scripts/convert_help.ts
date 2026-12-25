import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { isObsolete } from "../server/obsolete";
import { getString } from "../server/util";
import guideTopics from "./convert/guide_topics.json" with { type: "json" };
import refParameters from "./convert/ref_parameters.json" with { type: "json" };
import { describeFromTable, readEnumEntry } from "./convert/enums";
import { cleanText, parse, toMarkdown } from "./convert/prose";
import { idFromHref, readReferenceTopic, type ReferenceTopic } from "./convert/topic";
import { normalizeLink, REFERENCE_DOCSETS, SETTINGS_PAGE, type Topic } from "./fetch_help";

/**
 * Turns the pages fetch_help.ts downloaded into the corpus the server reads:
 *
 *   bun run scripts/convert_help.ts 2026 <downloaded pages> solidworks-api
 *   bun run build:indexes
 *
 * Replaces everything in the output directory except the derived indexes.
 */

const HELP_SITE = "https://help.solidworks.com";
const GUIDE_FOLDER = "sldworksapiprogguide";
const RELEASE_NOTES = "sldworksapi/ReleaseNotes-sldworksapi.html";
/** How many settings pages the description of an enum member names. */
const MAX_SETTING_PAGES = 3;
const FUNCTIONAL_CATEGORIES = "sldworksapi/FunctionalCategories-sldworksapi.html";

/** Folder on the site -> docset in the corpus. */
const DOCSETS: Record<keyof typeof REFERENCE_DOCSETS, string> = {
  sldworksapi: "sldworksapi",
  swconst: "swconst",
  swpublishedapi: "swpublished",
  swcommands: "swcommands",
  swdimxpertapi: "swdimxpert",
  swmotionstudyapi: "swmotionstudy",
};

interface SearchDocument {
  id: string;
  path: string;
  type: string;
  interface: string;
  title: string;
  summary: string;
  docset: string;
  keywords: string[];
  categories: string[];
  parameters: string[];
  returns: string;
  since?: string;
  /** What the parameters and the return value are for, to find the page by. */
  details?: string;
  /** Page on the site, for guides; reference pages follow from their id. */
  page?: string;
}

interface CatalogEntry {
  file: string;
  member_count: number;
  members: Record<string, string>;
}

interface DocsetIndex {
  interfaces: Record<string, CatalogEntry>;
  enums: Record<string, string>;
}

const KEYWORD_STOPWORDS = new Set(
  ("a an and are as at be by class else enum event for from get gets if in interface into is method of on or property " +
    "set sets system that the then these this those to with").split(" "),
);

function splitIdentifier(name: string): string[] {
  return name
    .replaceAll("_", " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .split(/\s+/)
    .filter((word) => word.length > 1);
}

function keywordsFrom(...texts: string[]): string[] {
  const words = texts.flatMap((text) => text.split(/[^A-Za-z0-9_]+/)).map((word) => word.toLowerCase());
  return [...new Set(words.filter((word) => word.length > 1 && !KEYWORD_STOPWORDS.has(word)))];
}

/** Part of a name -> category, for pages the help doesn't categorize itself. */
const CATEGORY_BY_NAME: ReadonlyArray<readonly [string, string]> = [
  ["Assembly", "assemblies"], ["Drawing", "drawings"], ["Part", "parts"], ["Sketch", "sketches"],
  ["Feature", "features"], ["Select", "selections"], ["Dimension", "dimensions"], ["Annotation", "dimensions"],
  ["Body", "geometry"], ["Face", "geometry"], ["Edge", "geometry"], ["Vertex", "geometry"], ["File", "file-io"],
  ["Save", "file-io"], ["Open", "file-io"], ["Import", "file-io"], ["Export", "file-io"], ["View", "ui"],
  ["User", "ui"], ["Command", "ui"],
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

/** The options a settings page is about, by their label in the dialog and by enum member. */
function settingNames(body: string): string {
  const labels = Array.from(body.matchAll(/^\| ([^|]+) \|/gm), ([, label = ""]) => label.replace(/-{3,}/g, ""));
  const members = Array.from(body.matchAll(/_e\s*\.\s*sw(\w+)/g), ([, member = ""]) => member);
  return cleanText([...new Set([...labels, ...members])].join(" "));
}

/** Passes parameters as the type library does, and tells the reader where that isn't what the help page says. */
export function correctSignature(id: string, published: string): { signature: string; note: string } {
  let signature = published;
  const corrected = ((refParameters as Record<string, string[]>)[id] ?? []).filter((name) => {
    const before = signature;
    signature = signature.replace(new RegExp(`\\bout (?=\\S+ ${name}[,)])`), "ref ");
    return signature !== before;
  });
  const names = corrected.map((name) => `\`${name}\``).join(", ").replace(/, (?=[^,]*$)/, " and ");
  const note = names ? `The help page gives ${names} as \`out\`; the SOLIDWORKS type library defines \`ref\`.` : "";
  return { signature, note };
}

function fence(code: string, language: string): string {
  return `\`\`\`${language}\n${code}\n\`\`\``;
}

function section(heading: string, text: string): string {
  return text ? `\n\n## ${heading}\n\n${text}` : "";
}

function bullet(label: string, text: string): string {
  if (!text) {
    return `- ${label}`;
  }
  return /\n/.test(text) ? `- ${label}:\n\n  ${text.replace(/\n(?!\n|$)/g, "\n  ")}` : `- ${label}: ${text}`;
}

export class CorpusWriter {
  readonly documents: SearchDocument[] = [];
  readonly index = new Map<string, DocsetIndex>();
  private readonly names = new Map<string, string>();
  private readonly categories = new Map<string, string[]>();
  private readonly introduced = new Map<string, string>();
  private readonly guideTitles = new Map<string, string>();
  /** `swuserpreferencetoggle_e.swfoo` -> titles of the settings pages that use it. */
  private readonly settings = new Map<string, Set<string>>();

  constructor(
    private readonly release: string,
    private readonly source: string,
    private readonly output: string,
  ) {}

  run(): void {
    for (const directory of [...Object.values(DOCSETS), "progguide", "json"]) {
      fs.rmSync(path.join(this.output, directory), { recursive: true, force: true });
    }
    const pages = new Map<keyof typeof REFERENCE_DOCSETS, string[]>();
    for (const folder of Object.keys(REFERENCE_DOCSETS) as Array<keyof typeof REFERENCE_DOCSETS>) {
      const found = this.referencePages(folder);
      pages.set(folder, found);
      this.index.set(DOCSETS[folder], { interfaces: {}, enums: {} });
      for (const page of found) {
        const id = idFromHref(page) as string;
        if (!this.names.has(id.toLowerCase())) {
          this.names.set(id.toLowerCase(), id);
        }
      }
    }
    this.index.set("progguide", { interfaces: {}, enums: {} });
    this.readCategories();
    this.readReleaseNotes();
    const guides = this.guidePages();
    guides.forEach(({ page, title }) => this.guideTitles.set(page.toLowerCase(), title));
    this.readSettings(guides);

    for (const [folder, found] of pages) {
      found.forEach((page) => this.reference(folder, page));
    }
    for (const { page, title } of guides) {
      this.guide(page, title);
    }
    this.writeIndexes();
  }

  private topic(page: string): Topic | undefined {
    const file = path.join(this.source, `${page}.json`);
    return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as Topic) : undefined;
  }

  /** Pages below a folder of the download, sorted. */
  private pagesIn(folder: string): string[] {
    const directory = path.join(this.source, folder);
    const names = fs.existsSync(directory) ? (fs.readdirSync(directory, { recursive: true }) as string[]) : [];
    return names
      .filter((name) => name.endsWith(".json"))
      .map((name) => `${folder}/${name.replaceAll(path.sep, "/").slice(0, -".json".length)}`)
      .sort();
  }

  private referencePages(folder: string): string[] {
    return this.pagesIn(folder)
      .filter((page) => idFromHref(page) !== undefined);
  }

  private guidePages(): Array<{ page: string; title: string }> {
    const known = guideTopics.map(({ page, title }) => ({ page: `${GUIDE_FOLDER}/${page}`, title }));
    const listed = new Set(known.map(({ page }) => page.toLowerCase()));
    const others = this.pagesIn(GUIDE_FOLDER)
      .filter((page) => !listed.has(page.toLowerCase()))
      .map((page) => ({ page, title: cleanText(this.topic(page)?.title ?? "") }));
    const taken = new Set<string>();
    const settings = this.pagesIn("swconst")
      .filter((page) => SETTINGS_PAGE.test(page))
      .map((page) => {
        // "ools > Evaluate": one title lost its first letter.
        const title = cleanText(this.topic(page)?.title ?? "").replace(/<\/?\w+>/g, "").replace(/^ools\b/, "Tools");
        const isTaken = taken.has(title);
        taken.add(title);
        return { page, title: isTaken ? `${title} (${path.posix.basename(page).replace(/\.html?$/, "")})` : title };
      });
    const notes = [RELEASE_NOTES, ...this.pagesIn("releases")].map((page) => ({
      page,
      title: `Release Notes ${/\d{4}$/.exec(page)?.[0] ?? this.release}`,
    }));
    const titles = new Set<string>();
    return [...known, ...others, ...settings, { page: FUNCTIONAL_CATEGORIES, title: "Functional Categories" }, ...notes].filter(
      ({ page, title }) => {
        const isNew = title !== "" && !titles.has(title.toLowerCase()) && this.topic(page) !== undefined;
        titles.add(title.toLowerCase());
        return isNew;
      },
    );
  }

  private readCategories(): void {
    const topic = this.topic(FUNCTIONAL_CATEGORIES);
    const $ = parse(topic?.html ?? "");
    for (const heading of $("h4").toArray()) {
      const label = cleanText($(heading).text());
      const categories = CATEGORY_BY_HEADING.find(([pattern]) => pattern.test(label))?.[1] ?? ["documents"];
      for (const link of $(heading).nextUntil("h4").find("a[href]").toArray()) {
        const id = this.known(idFromHref($(link).attr("href") ?? ""));
        if (id && !id.includes(".")) {
          this.categories.set(id, categories);
        }
      }
    }
  }

  private categoriesOf(interfaceName: string, member = ""): string[] {
    const found = new Set(this.categories.get(interfaceName) ?? []);
    if (interfaceName === "ISldWorks" || interfaceName === "IModelDoc2") {
      found.add("core").add("documents");
    }
    for (const [part, category] of CATEGORY_BY_NAME) {
      if (`${interfaceName} ${member}`.includes(part)) {
        found.add(category);
      }
    }
    return found.size > 0 ? [...found].sort() : ["documents"];
  }

  /** The release notes list what each service pack added: the only source for many members' first release. */
  private readReleaseNotes(): void {
    for (const page of [...this.pagesIn("releases"), RELEASE_NOTES]) {
      const year = /\d{4}$/.exec(page)?.[0] ?? this.release;
      const $ = parse(this.topic(page)?.html ?? "");
      let pack = "";
      let isNew = false;
      for (const element of $("h4, h5, h6, li").toArray()) {
        const text = cleanText($(element).text());
        if (element.name === "li") {
          const [, type, member] = /^([ID][A-Z]\w+)(?:::(\w+))?(?=\s*(?:$|\())/.exec(text) ?? [];
          const id = this.known(member ? `${type}.${member}` : type);
          if (isNew && pack && id && !this.introduced.has(id)) {
            this.introduced.set(id, `${year} SP${Number(pack)}`);
          }
          continue;
        }
        const found = /^Service Pack (\d+(?:\.\d+)?)/i.exec(text)?.[1];
        if (found) {
          pack = found;
          isNew = false;
        } else if (/^(?:New|Obsolete|Changed|End of|Enhance)/i.test(text)) {
          isNew = /^New (?!and changed|functionality)/i.test(text);
        }
      }
    }
    // An interface is as old as its oldest member.
    const members = new Map<string, string[]>();
    for (const id of this.names.values()) {
      const [owner = "", member] = id.split(".");
      if (member) {
        members.set(owner, [...(members.get(owner) ?? []), id]);
      }
    }
    for (const [owner, ids] of members) {
      const releases = ids.map((id) => this.introduced.get(id));
      if (!this.introduced.has(owner) && releases.every((release) => release !== undefined)) {
        this.introduced.set(owner, releases.sort()[0] as string);
      }
    }
  }

  /** The documented spelling of an id, or undefined if there is no such page. */
  private known(id: string | undefined): string | undefined {
    return id === undefined ? undefined : this.names.get(id.toLowerCase());
  }

  private write(file: string, content: string): void {
    const target = path.join(this.output, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }

  private writePage(docset: string, file: string, frontmatter: Record<string, unknown>, body: string, json: object): void {
    const lines = Object.entries(frontmatter).map(([key, value]) =>
      Array.isArray(value) ? `${key}: [${value.join(", ")}]` : `${key}: ${String(value)}`,
    );
    this.write(`${docset}/${file}.md`, `---\n${lines.join("\n")}\n---\n\n${body.trim()}\n`);
    this.write(`json/${docset}/${file}.json`, `${JSON.stringify({ frontmatter, ...json }, null, 1)}\n`);
  }

  private reference(folder: keyof typeof REFERENCE_DOCSETS, page: string): void {
    const topic = this.topic(page) as Topic;
    const id = idFromHref(page) as string;
    if (this.known(id) !== id) {
      return; // Published twice, in other capitals: one name to COM, and one file on Windows.
    }
    const read = readReferenceTopic(topic);
    if (!read.description && !id.includes(".") && this.known(`I${id}`)) {
      return; // The class behind an interface, with nothing to say.
    }
    if (read.kind === "Enumeration") {
      this.enumeration(DOCSETS[folder], id, read);
    } else if (id.includes(".")) {
      this.member(DOCSETS[folder], id, read);
    } else {
      this.type(DOCSETS[folder], id, read);
    }
  }

  /** Example code stays on the help site: the pages link to it, also where it is on the member's own page. */
  private examples(docset: string, id: string, read: ReferenceTopic): { list: string; entries: Array<{ title: string; href: string }> } {
    // Some links lead to a reference page instead of an example.
    const entries = read.examples.filter(({ href }) => /^[^/:#~]+\.html?$/i.test(href));
    const base = `${HELP_SITE}/${this.release}/english/api/sldworksapi/`;
    if (read.hasInlineExample && docset === "sldworksapi") {
      const page = `SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.${id.replace(".", "~")}.html`;
      entries.push({ title: `Example on the help page of ${id}`, href: page });
    }
    const list = entries.map(({ title, href }) => `- [${title}](${base}${encodeURI(href)})`).join("\n");
    return { entries, list: [read.exampleNotes, list].filter(Boolean).join("\n\n") };
  }

  /** The settings pages tell which enum member stands for which option; the enum pages only refer to them. */
  private readSettings(guides: ReadonlyArray<{ page: string; title: string }>): void {
    for (const { page, title } of guides.filter((guide) => SETTINGS_PAGE.test(guide.page))) {
      const text = parse(this.topic(page)?.html ?? "")("body").text();
      for (const [, name = "", member = ""] of text.matchAll(/\b(sw\w+_e)\s*\.\s*(sw\w+)/g)) {
        const key = `${name}.${member}`.toLowerCase();
        this.settings.set(key, new Set([...(this.settings.get(key) ?? []), title]));
      }
    }
  }

  /** "See System Options and Document Properties." -> the page of that member's setting. */
  private settingOf(id: string, member: string, description: string): string {
    const pages = [...(this.settings.get(`${id}.${member}`.toLowerCase()) ?? [])];
    if (pages.length === 0 || !/^See System Options and Document Properties\.*$/.test(description)) {
      return description;
    }
    const more = pages.length > MAX_SETTING_PAGES ? ` and ${pages.length - MAX_SETTING_PAGES} more` : "";
    return `See ${pages.slice(0, MAX_SETTING_PAGES).map((title) => `"${title}"`).join(", ")}${more}.`;
  }

  private related(read: ReferenceTopic, self: string): string[] {
    const owner = self.split(".")[0];
    return [...new Set(read.seeAlso.flatMap((id) => this.known(id) ?? []))].filter((id) => id !== self && id !== owner);
  }

  private member(docset: string, id: string, read: ReferenceTopic): void {
    const [owner = "", name = ""] = id.split(".");
    const type = read.kind === "Property" ? "property" : "method";
    const since = read.since || this.introduced.get(id) || "";
    const categories = this.categoriesOf(owner, name);
    const related = this.related(read, id);
    const examples = this.examples(docset, id, read);
    const summary = cleanText(read.description);
    const { signature, note } = correctSignature(id, read.signature);
    const frontmatter = {
      type,
      interface: owner,
      member: name,
      returns: read.returnType || "unknown",
      docset,
      deprecated: isObsolete(summary),
      since_version: since || "unknown",
      categories,
      ...(type === "property" ? { readonly: read.isReadOnly } : {}),
    };
    const body =
      `# ${id}\n\n${read.description}` +
      section("Signature", signature ? [fence(signature, "csharp"), note].filter(Boolean).join("\n\n") : "") +
      section("Parameters", read.parameters.map(({ name: parameter, type: kind, description }) => bullet(`\`${parameter}\` (${kind})`, description)).join("\n")) +
      section("Return Value", read.returns) +
      section("Remarks", read.remarks) +
      section("Availability", since ? `SOLIDWORKS ${since} and later` : "") +
      section("Examples", examples.list) +
      section("See Also", related.map((entry) => `- \`${entry}\``).join("\n"));
    this.writePage(docset, `interfaces/${owner}/${name}`, frontmatter, body, {
      title: id,
      description: read.description,
      signature,
      ...(note ? { signature_note: note } : {}),
      parameters: read.parameters,
      returns: read.returns,
      remarks: read.remarks,
      examples: examples.entries,
      related,
    });
    const entry = this.interfaceEntry(docset, owner);
    entry.member_count += 1;
    entry.members[name] = `interfaces/${owner}/${name}.md`;
    this.documents.push({
      id,
      path: `interfaces/${owner}/${name}.md`,
      type,
      interface: owner,
      title: name,
      summary,
      docset,
      keywords: keywordsFrom(
        ...splitIdentifier(owner), ...splitIdentifier(name),
        ...read.parameters.flatMap((parameter) => [...splitIdentifier(parameter.name), ...splitIdentifier(parameter.type)]),
        read.returnType,
      ),
      details: cleanText([...read.parameters.map(({ description }) => description), read.returns].join(" ")),
      categories,
      parameters: read.parameters.map((parameter) => parameter.name),
      returns: read.returnType || "unknown",
      ...(since ? { since } : {}),
    });
  }

  private interfaceEntry(docset: string, name: string): CatalogEntry {
    const { interfaces } = this.index.get(docset) as DocsetIndex;
    return (interfaces[name] ??= { file: `interfaces/${name}/_interface.md`, member_count: 0, members: {} });
  }

  /** An interface, or a delegate: the signature of an event handler. */
  private type(docset: string, id: string, read: ReferenceTopic): void {
    const isEvent = read.kind === "Delegate";
    const type = isEvent ? "event" : "interface";
    const since = read.since || this.introduced.get(id) || "";
    const categories = this.categoriesOf(id);
    const related = this.related(read, id);
    const examples = this.examples(docset, id, read);
    const accessors = [...new Set(read.accessors.flatMap((names) => names.map((name) => this.known(name)).find(Boolean) ?? []))].filter((entry) => entry !== id);
    const summary = cleanText(read.description);
    const frontmatter = {
      type,
      interface: id,
      docset,
      deprecated: isObsolete(summary),
      since_version: since || "unknown",
      categories,
    };
    const body =
      `# ${id}\n\n${read.description}` +
      section("Signature", read.signature ? fence(read.signature, "csharp") : "") +
      section("Parameters", read.parameters.map(({ name, type: kind, description }) => bullet(`\`${name}\` (${kind})`, description)).join("\n")) +
      section("Return Value", read.returns) +
      section("Remarks", read.remarks) +
      section("Availability", since ? `SOLIDWORKS ${since} and later` : "") +
      section("Examples", examples.list) +
      section("See Also", related.map((entry) => `- \`${entry}\``).join("\n")) +
      section("Accessors", accessors.map((entry) => `- \`${entry}\``).join("\n"));
    this.interfaceEntry(docset, id);
    this.writePage(docset, `interfaces/${id}/_interface`, frontmatter, body, {
      title: id,
      description: read.description,
      ...(isEvent ? { signature: read.signature, parameters: read.parameters, returns: read.returns } : {}),
      remarks: read.remarks,
      examples: examples.entries,
      related,
      ...(isEvent ? {} : { accessors }),
    });
    const words = isEvent ? id.replace(/^D(\w+?)Events_(\w+?)EventHandler$/, "$1 $2") : id;
    this.documents.push({
      id,
      path: `interfaces/${id}/_interface.md`,
      type,
      interface: id,
      title: id,
      summary,
      docset,
      keywords: keywordsFrom(...words.split(" ").flatMap(splitIdentifier), ...(isEvent ? ["event", "notification"] : [])),
      categories,
      parameters: read.parameters.map(({ name }) => name),
      returns: isEvent ? read.returnType : "",
      ...(since ? { since } : {}),
    });
  }

  private enumeration(docset: string, id: string, read: ReferenceTopic): void {
    const values = describeFromTable(
      read.values.map(({ member, description }) => readEnumEntry(id, member, description)),
      read.remarks,
    ).map((entry) => ({ ...entry, description: this.settingOf(id, entry.member, entry.description) }));
    const summary = cleanText(read.description);
    const related = this.related(read, id);
    const frontmatter = { type: "enum", name: id, docset, member_count: values.length, categories: ["constants"] };
    const cell = (text: string): string => text.replace(/\s*\n\s*/g, " ").replace(/(?<!\\)\|/g, "\\|");
    const table = values.map(({ member, value, description }) => `| \`${member}\` | ${value} | ${cell(description)} |`);
    const body =
      `# ${id}\n\n${read.description}` +
      section("Values", ["| Member | Value | Description |", "|---|---|---|", ...table].join("\n")) +
      section("Remarks", read.remarks) +
      section("See Also", related.map((entry) => `- \`${entry}\``).join("\n"));
    this.writePage(docset, `enums/${id}`, frontmatter, body, {
      title: id,
      description: read.description,
      values,
      remarks: read.remarks,
      related,
    });
    (this.index.get(docset) as DocsetIndex).enums[id] = `enums/${id}.md`;
    this.documents.push({
      id,
      path: `enums/${id}.md`,
      type: "enum",
      interface: "",
      title: id,
      summary,
      docset,
      keywords: keywordsFrom(...splitIdentifier(id)),
      categories: ["constants"],
      parameters: [],
      returns: "",
    });
  }

  private guide(page: string, title: string): void {
    const topic = this.topic(page) as Topic;
    const $ = parse(topic.html);
    const isNotes = page === RELEASE_NOTES || page.startsWith("releases/");
    const isGuide = page.startsWith(`${GUIDE_FOLDER}/`);
    const isSetting = SETTINGS_PAGE.test(page);
    const folder = isNotes ? "sldworksapi" : path.posix.dirname(page);
    $("#pagetop, #hsglossaryitembox").remove();
    // Pages repeat the name of the help and their own title on top.
    const chrome = new Set([title, topic.title, "SOLIDWORKS API Help"].map((text) => cleanText(text).toLowerCase()));
    const blocks = toMarkdown($, $("body").get(0)?.children ?? []).split("\n\n");
    while (chrome.has(cleanText((blocks[0] ?? "").replace(/^#+ /, "")).toLowerCase())) {
      blocks.shift();
    }
    const body = blocks
      .join("\n\n")
      .replace(/^ *(?:Back to top|Glossary Item Box)\.?$/gim, "")
      .replace(/^[.,;:]$/gm, "")
      .replace(/^### (Service Pack|New|Obsolete|Changed|End of)?/gm, (_heading, word?: string) =>
        isNotes ? `${word === "Service Pack" ? "##" : word ? "###" : "####"} ${word ?? ""}` : `## ${word ?? ""}`,
      )
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    if (!body) {
      return; // Nothing but a picture.
    }
    const links = $("a[href]").toArray().map((link) => $(link).attr("href") ?? "");
    const members = [...new Set(links.flatMap((href) => this.known(idFromHref(href)) ?? []))];
    const related = [
      ...new Set(links.flatMap((href) => this.guideTitles.get((normalizeLink(folder, href) ?? "").toLowerCase()) ?? [])),
    ].filter((other) => other !== title);
    const docset = isGuide ? "progguide" : isSetting ? "swconst" : "sldworksapi";
    const slug = (isGuide || isSetting ? path.posix.basename(page).replace(/\.html?$/, "") : title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const headings = Array.from(body.matchAll(/^## (.+)$/gm), ([, heading = ""]) => heading);
    const summary = isSetting
      ? `Which enum members and methods get and set the options under ${title}.`
      : isNotes
      ? `What each service pack of SOLIDWORKS ${/\d{4}/.exec(title)?.[0] ?? ""} added to the API and made obsolete.`
      : (body.split("\n\n").find((block) => /^[A-Z]/.test(block) && !block.startsWith("NOTE")) ?? "").replace(/\s+/g, " ").slice(0, 300);
    const year = isNotes ? (/\d{4}/.exec(title)?.[0] ?? this.release) : this.release;
    this.writePage(
      docset,
      `patterns/${slug}`,
      { type: "pattern", title, categories: ["documents"] },
      `# ${title}\n\n${body}` + section("See Also", related.map((entry) => `- ${entry}`).join("\n")),
      { title, body, members: isGuide ? members : [], related },
    );
    this.documents.push({
      id: title,
      path: `patterns/${slug}.md`,
      type: "pattern",
      interface: "",
      title,
      summary,
      docset,
      keywords: keywordsFrom(title, ...headings, ...(isNotes ? ["what's new", "changes", "version"] : [])),
      ...(isSetting ? { details: settingNames(body) } : {}),
      categories: ["documents"],
      parameters: [],
      returns: "",
      page: isNotes ? `${year}/english/api/${RELEASE_NOTES}` : `${year}/english/api/${page}`,
    });
  }

  private writeIndexes(): void {
    const header = { generated: new Date().toISOString().slice(0, 10), solidworks_version: this.release };
    const json = (file: string): string => file.replace(/\.md$/, ".json");
    const docsets = Object.fromEntries(this.index);
    const jsonDocsets = Object.fromEntries(
      Array.from(this.index, ([docset, { interfaces, enums }]) => {
        const locate = (file: string): string => `json/${docset}/${json(file)}`;
        const relocate = (files: Record<string, string>): Record<string, string> =>
          Object.fromEntries(Object.entries(files).map(([name, file]) => [name, locate(file)]));
        return [
          docset,
          {
            interfaces: Object.fromEntries(
              Object.entries(interfaces).map(([name, { file, member_count, members }]) => [
                name,
                { file: locate(file), member_count, members: relocate(members) },
              ]),
            ),
            enums: relocate(enums),
          },
        ];
      }),
    );
    this.write("_index.json", `${JSON.stringify({ ...header, docsets }, null, 1)}\n`);
    this.write("json/_index.json", `${JSON.stringify({ ...header, docsets: jsonDocsets }, null, 1)}\n`);
    this.write("_search_index.json", `${JSON.stringify({ documents: this.documents }, null, 1)}\n`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [release = "", source, output] = process.argv.slice(2);
  if (!/^\d{4}$/.test(release) || !source || !output) {
    console.error("Usage: bun run scripts/convert_help.ts <year> <downloaded pages> <output>");
    process.exit(1);
  }
  const writer = new CorpusWriter(release, source, output);
  writer.run();
  const undocumented = writer.documents.filter(({ summary }) => getString(summary) === "").length;
  console.log(`${writer.documents.length} pages written, ${undocumented} of them without a description`);
}
