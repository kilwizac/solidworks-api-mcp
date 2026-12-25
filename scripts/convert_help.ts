import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { isObsolete } from "../server/obsolete";
import { PUBLISHED } from "../server/render";
import { getString } from "../server/util";
import refParameters from "./convert/ref_parameters.json" with { type: "json" };
import { describeFromTable, readEnumEntry } from "./convert/enums";
import { categoriesOf, readCategories, readReleaseNotes, readSettings } from "./convert/metadata";
import { cleanText, parse, toMarkdown } from "./convert/prose";
import { keywordsFrom, settingNames, splitIdentifier, type SearchDocument } from "./convert/search_index";
import { GUIDE_FOLDER, guidePages, RELEASE_NOTES, Source } from "./convert/source";
import { idFromHref, parseAvailability, readReferenceTopic, type ReferenceTopic } from "./convert/topic";
import { normalizeLink, SETTINGS_PAGE, type Topic } from "./fetch_help";

/**
 * Turns the pages fetch_help.ts downloaded into the corpus the server reads:
 *
 *   bun run scripts/convert_help.ts 2026 <downloaded pages> solidworks-api
 *   bun run build:indexes
 *
 * Replaces everything in the output directory except the derived indexes.
 */

const HELP_SITE = "https://help.solidworks.com";
/** How many settings pages the description of an enum member names. */
const MAX_SETTING_PAGES = 3;

/** Folder on the site -> docset in the corpus. */
const DOCSETS: Record<string, string> = Object.fromEntries(Object.entries(PUBLISHED).map(([docset, { folder }]) => [folder, docset]));

interface CatalogEntry {
  file: string;
  members: Record<string, string>;
}

interface DocsetIndex {
  interfaces: Record<string, CatalogEntry>;
  enums: Record<string, string>;
}

/** Passes parameters as the type library does, and tells the reader where that isn't what the help page says. */
function correctSignature(id: string, published: string): { signature: string; note: string } {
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
  private categories: ReadonlyMap<string, string[]> = new Map();
  private introduced: ReadonlyMap<string, string> = new Map();
  private readonly guideTitles = new Map<string, string>();
  /** `swuserpreferencetoggle_e.swfoo` -> titles of the settings pages that use it. */
  private settings: ReadonlyMap<string, Set<string>> = new Map();
  private readonly source: Source;

  constructor(
    private readonly release: string,
    source: string,
    private readonly output: string,
  ) {
    this.source = new Source(source);
  }

  run(): void {
    for (const directory of [...Object.values(DOCSETS), "progguide", "json"]) {
      fs.rmSync(path.join(this.output, directory), { recursive: true, force: true });
    }
    const pages = new Map<string, string[]>();
    for (const [folder, docset] of Object.entries(DOCSETS)) {
      const found = this.referencePages(folder);
      pages.set(folder, found);
      this.index.set(docset, { interfaces: {}, enums: {} });
      for (const page of found) {
        const id = idFromHref(page) as string;
        if (!this.names.has(id.toLowerCase())) {
          this.names.set(id.toLowerCase(), id);
        }
      }
    }
    this.index.set("progguide", { interfaces: {}, enums: {} });
    const known = (id: string | undefined): string | undefined => this.known(id);
    this.categories = readCategories(this.source, known);
    this.introduced = readReleaseNotes(this.source, this.release, known, this.names.values());
    const guides = guidePages(this.source, this.release);
    guides.forEach(({ page, title }) => this.guideTitles.set(page.toLowerCase(), title));
    this.settings = readSettings(this.source, guides);

    for (const [folder, found] of pages) {
      found.forEach((page) => this.reference(DOCSETS[folder] as string, page));
    }
    for (const { page, title } of guides) {
      this.guide(page, title);
    }
    this.writeIndexes();
  }

  private referencePages(folder: string): string[] {
    return this.source.pagesIn(folder)
      .filter((page) => idFromHref(page) !== undefined);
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

  private reference(docset: string, page: string): void {
    const topic = this.source.topic(page) as Topic;
    const id = idFromHref(page) as string;
    if (this.known(id) !== id) {
      return; // Published twice, in other capitals: one name to COM, and one file on Windows.
    }
    const read = readReferenceTopic(topic);
    if (!read.description && !id.includes(".") && this.known(`I${id}`)) {
      return; // The class behind an interface, with nothing to say.
    }
    if (read.kind === "Enumeration") {
      this.enumeration(docset, id, read);
    } else if (id.includes(".")) {
      this.member(docset, page, id, read);
    } else {
      this.type(docset, page, id, read);
    }
  }

  /** Example code stays on the help site: the pages link to it, also where it is on the member's own page. */
  private examples(page: string, id: string, read: ReferenceTopic): { list: string; entries: Array<{ title: string; href: string }> } {
    // Some links lead to a reference page instead of an example.
    const entries = read.examples.filter(({ href }) => /^[^/:#~]+\.html?$/i.test(href));
    const base = `${HELP_SITE}/${this.release}/english/api/${path.posix.dirname(page)}/`;
    if (read.hasInlineExample) {
      entries.push({ title: `Example on the help page of ${id}`, href: path.posix.basename(page) });
    }
    const list = entries.map(({ title, href }) => `- [${title}](${base}${encodeURI(href)})`).join("\n");
    return { entries, list: [read.exampleNotes, list].filter(Boolean).join("\n\n") };
  }

  /** The release a page is about, in the words of the help and as `2024 SP0`. */
  private availability(id: string, read: ReferenceTopic): { since: string; availability: string } {
    const since = parseAvailability(read.availability);
    const introduced = this.introduced.get(id);
    if (since || !introduced) {
      return { since, availability: read.availability };
    }
    const source = `Listed as new in SOLIDWORKS ${introduced} by the release notes.`;
    return { since: introduced, availability: [read.availability, source].filter(Boolean).join(" ") };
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

  private member(docset: string, page: string, id: string, read: ReferenceTopic): void {
    const [owner = "", name = ""] = id.split(".");
    const type = read.kind === "Property" ? "property" : "method";
    const { since, availability } = this.availability(id, read);
    const categories = categoriesOf(this.categories, owner, name);
    const related = this.related(read, id);
    const examples = this.examples(page, id, read);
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
      section("Availability", availability) +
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
      ...(availability ? { availability } : {}),
      ...(read.exampleNotes ? { example_notes: read.exampleNotes } : {}),
      examples: examples.entries,
      related,
    });
    this.interfaceEntry(docset, owner).members[name] = `interfaces/${owner}/${name}.md`;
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
    return (interfaces[name] ??= { file: `interfaces/${name}/_interface.md`, members: {} });
  }

  /** An interface, or a delegate: the signature of an event handler. */
  private type(docset: string, page: string, id: string, read: ReferenceTopic): void {
    const isEvent = read.kind === "Delegate";
    const type = isEvent ? "event" : "interface";
    const { since, availability } = this.availability(id, read);
    const categories = categoriesOf(this.categories, id);
    const related = this.related(read, id);
    const examples = this.examples(page, id, read);
    const accessors = [...new Set(read.accessors.flatMap((names) => names.map((name) => this.known(name)).find(Boolean) ?? []))].filter((entry) => entry !== id);
    // What a note names isn't repeated without it.
    const plain = accessors.filter((entry) => !read.accessorNotes.some((note) => note.replace(/\s*::\s*/g, ".").includes(entry)));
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
      section("Availability", availability) +
      section("Examples", examples.list) +
      section("See Also", related.map((entry) => `- \`${entry}\``).join("\n")) +
      section("Accessors", [...plain.map((entry) => `- \`${entry}\``), ...read.accessorNotes.map((note) => `- ${note}`)].join("\n"));
    this.interfaceEntry(docset, id);
    this.writePage(docset, `interfaces/${id}/_interface`, frontmatter, body, {
      title: id,
      description: read.description,
      ...(isEvent ? { signature: read.signature, parameters: read.parameters, returns: read.returns } : {}),
      remarks: read.remarks,
      ...(availability ? { availability } : {}),
      ...(read.exampleNotes ? { example_notes: read.exampleNotes } : {}),
      examples: examples.entries,
      related,
      ...(isEvent ? {} : { accessors }),
      ...(read.accessorNotes.length > 0 ? { accessor_notes: read.accessorNotes } : {}),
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
    const topic = this.source.topic(page) as Topic;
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
    if (!body.replace(/\[Picture on the help page: [^\]]*\]/g, "").trim()) {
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
    const docsets = Object.fromEntries(this.index);
    this.write("_index.json", `${JSON.stringify({ ...header, docsets }, null, 1)}\n`);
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
