import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import guideTopics from "./convert/guide_topics.json" with { type: "json" };

/**
 * Downloads the published SOLIDWORKS API help of one release, as the input of convert_help.ts:
 *
 *   bun run scripts/fetch_help.ts 2026 <directory>
 *
 * Reads the ordinary public pages, a few at a time, and keeps only the topic itself
 * (`<directory>/<docset>/<page>.json`: `{ title, html }`). Start it again to resume: pages it
 * already has are skipped. Stops when the site starts refusing requests.
 */

const SITE = "https://help.solidworks.com";
const CONCURRENCY = 4;
const RETRIES = 4;
const MAX_REFUSALS = 5;

/** First release whose release notes list the API changes per service pack. */
const FIRST_RELEASE_NOTES = 2010;

/** Folder on the site -> assembly documented there. */
export const REFERENCE_DOCSETS = {
  sldworksapi: "sldworks",
  swconst: "swconst",
  swpublishedapi: "swpublished",
  swcommands: "swcommands",
  swdimxpertapi: "swdimxpert",
  swmotionstudyapi: "swmotionstudy",
} as const;
const GUIDE = "sldworksapiprogguide";
/** Pages on which enum member and method belong to each system option and document property. */
export const SETTINGS_PAGE = /^swconst\/(?!SolidWorks\.Interop\.)[^/]+\.html?$/i;

export interface Topic {
  title: string;
  html: string;
}

/** The site links to the same page in different capitalizations; the first folder and file seen win. */
export function normalizeLink(folder: string, href: string): string | undefined {
  const bare = href.split(/[?#]/)[0] ?? "";
  if (!/\.html?$/i.test(bare) || /^[a-z-]+:/i.test(bare)) {
    return undefined;
  }
  const resolved = path.posix.normalize(path.posix.join(folder, decodeURIComponent(bare)));
  return resolved.replace(/solidworks\.interop\.(\w+)/gi, (_match, assembly: string) => `SolidWorks.Interop.${assembly.toLowerCase()}`);
}

export function links(topic: Topic, folder: string): string[] {
  const found = Array.from(topic.html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/gi), ([, href = ""]) => normalizeLink(folder, href.replaceAll("&amp;", "&")));
  return [...new Set(found.filter((link): link is string => link !== undefined))];
}

function topicIn(page: string): Topic | undefined {
  const json = /<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/.exec(page)?.[1];
  const content = json ? JSON.parse(json)?.props?.pageProps?.helpContentData : undefined;
  return typeof content?.helpText === "string" && content.helpText.trim() !== ""
    ? { title: String(content.title ?? ""), html: content.helpText }
    : undefined;
}

class Fetcher {
  private refusals = 0;
  readonly missing = new Set<string>();
  fetched = 0;

  constructor(
    private readonly release: string,
    private readonly directory: string,
  ) {
    const file = path.join(directory, "missing.json");
    if (fs.existsSync(file)) {
      (JSON.parse(fs.readFileSync(file, "utf8")) as string[]).forEach((page) => this.missing.add(page));
    }
  }

  saveMissing(): void {
    fs.writeFileSync(path.join(this.directory, "missing.json"), JSON.stringify([...this.missing].sort(), null, 1));
  }

  async topic(page: string): Promise<Topic | undefined> {
    const file = path.join(this.directory, `${page}.json`);
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, "utf8")) as Topic;
    }
    if (this.missing.has(page)) {
      return undefined;
    }
    const topic = await this.download(page);
    if (!topic) {
      this.missing.add(page);
      return undefined;
    }
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(`${file}.part`, JSON.stringify(topic));
    fs.renameSync(`${file}.part`, file);
    this.fetched += 1;
    if (this.fetched % 250 === 0) {
      console.log(`${this.fetched} pages fetched (${page})`);
      this.saveMissing();
    }
    return topic;
  }

  private async download(page: string): Promise<Topic | undefined> {
    // `releases/2019` stands for the release notes of an earlier year.
    const year = /^releases\/(\d{4})$/.exec(page)?.[1];
    const topic = year ? "sldworksapi/ReleaseNotes-sldworksapi.html" : page;
    const url = `${SITE}/${year ?? this.release}/english/api/${topic.split("/").map(encodeURIComponent).join("/")}`;
    for (let attempt = 0; ; attempt += 1) {
      try {
        const response = await fetch(url, { headers: { "User-Agent": "docs-fetch/1.0" } });
        const body = await response.text();
        if (response.status === 404) {
          return undefined;
        }
        if (response.status === 403 || response.status === 429) {
          this.refusals += 1;
          if (this.refusals >= MAX_REFUSALS) {
            console.error(`The site refuses requests (${response.status}); stopping. Resume later.`);
            this.saveMissing();
            process.exit(2);
          }
          throw new Error(`refused with ${response.status}`);
        }
        if (!response.ok) {
          throw new Error(`status ${response.status}`);
        }
        this.refusals = 0;
        return topicIn(body);
      } catch (error) {
        if (attempt >= RETRIES) {
          throw new Error(`${page}: ${error instanceof Error ? error.message : String(error)}`);
        }
        await new Promise((resolve) => setTimeout(resolve, 2000 * 2 ** attempt));
      }
    }
  }

  async all(pages: Iterable<string>): Promise<Map<string, Topic>> {
    const queue = [...new Set(pages)];
    const found = new Map<string, Topic>();
    const worker = async (): Promise<void> => {
      for (let page = queue.shift(); page !== undefined; page = queue.shift()) {
        const topic = await this.topic(page);
        if (topic) {
          found.set(page, topic);
        }
      }
    };
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    return found;
  }
}

async function main(release: string, directory: string, known: string | undefined): Promise<void> {
  fs.mkdirSync(directory, { recursive: true });
  const fetcher = new Fetcher(release, directory);

  const earlier = Array.from({ length: Number(release) - FIRST_RELEASE_NOTES }, (_, index) => FIRST_RELEASE_NOTES + index);
  await fetcher.all(["sldworksapi/ReleaseNotes-sldworksapi.html", ...earlier.map((year) => `releases/${year}`)]);
  const guide = await fetcher.all([
    "sldworksapi/FunctionalCategories-sldworksapi.html",
    ...guideTopics.map(({ page }) => `${GUIDE}/${page}`),
  ]);
  // The site serves no contents page for the guide: also follow links to topics the list doesn't have.
  const seen = new Set<string>(guide.keys());
  let frontier = [...guide].flatMap(([page, topic]) => links(topic, path.posix.dirname(page)));
  const isGuide = (page: string): boolean =>
    (page.startsWith(`${GUIDE}/`) || SETTINGS_PAGE.test(page)) && !seen.has(page);

  for (const [folder, assembly] of Object.entries(REFERENCE_DOCSETS)) {
    const prefix = `${folder}/SolidWorks.Interop.${assembly}~SolidWorks.Interop.${assembly}`;
    const namespace = await fetcher.topic(`${prefix}_namespace.html`);
    if (!namespace) {
      console.error(`No index page for ${folder}`);
      continue;
    }
    const isType = (page: string): boolean => page.startsWith(`${prefix}.`) && !page.slice(prefix.length).includes("~");
    const types = links(namespace, folder).filter(isType);
    const typePages = await fetcher.all(types);
    const interfaces = [...typePages].filter(([, { title }]) => /Interface\s*$/.test(title)).map(([page]) => page);
    const memberLists = await fetcher.all(interfaces.map((page) => page.replace(/\.html$/, "_members.html")));
    const members = [...memberLists.values()].flatMap((topic) =>
      links(topic, folder).filter((page) => page.startsWith(`${prefix}.`) && page.slice(prefix.length).includes("~")),
    );
    // Pages of the previous release that the member lists leave out may still be published.
    const previous = known && folder === "sldworksapi" ? knownMembers(known, prefix) : [];
    console.log(`${folder}: ${types.length} types, ${new Set(members).size} members listed`);
    const memberPages = await fetcher.all([...members, ...previous]);
    for (const [page, topic] of [...typePages, ...memberPages]) {
      frontier.push(...links(topic, path.posix.dirname(page)).filter(isGuide));
    }
  }

  while ((frontier = [...new Set(frontier)].filter(isGuide)).length > 0) {
    frontier.forEach((page) => seen.add(page));
    const topics = await fetcher.all(frontier);
    frontier = [...topics].flatMap(([page, topic]) => links(topic, path.posix.dirname(page)));
  }
  fetcher.saveMissing();
  console.log(`Done: ${fetcher.fetched} fetched now, ${fetcher.missing.size} linked pages not published`);
}

function knownMembers(root: string, prefix: string): string[] {
  const { docsets } = JSON.parse(fs.readFileSync(path.join(root, "_index.json"), "utf8"));
  return Object.entries(docsets.sldworksapi.interfaces as Record<string, { members: Record<string, string> }>).flatMap(
    ([name, { members }]) => [`${prefix}.${name}.html`, ...Object.keys(members).map((member) => `${prefix}.${name}~${member}.html`)],
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [release = "", directory, known] = process.argv.slice(2);
  if (!/^\d{4}$/.test(release) || !directory) {
    console.error("Usage: bun run scripts/fetch_help.ts <year> <directory> [previous corpus]");
    process.exit(1);
  }
  await main(release, directory, known);
}
