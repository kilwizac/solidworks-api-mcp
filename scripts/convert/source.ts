import fs from "node:fs";
import path from "node:path";

import { SETTINGS_PAGE, type Topic } from "../fetch_help";
import guideTopics from "./guide_topics.json" with { type: "json" };
import { cleanText } from "./prose";

/** Reads the downloaded pages, and says which of them become guides. */

export const GUIDE_FOLDER = "sldworksapiprogguide";
export const RELEASE_NOTES = "sldworksapi/ReleaseNotes-sldworksapi.html";
export const FUNCTIONAL_CATEGORIES = "sldworksapi/FunctionalCategories-sldworksapi.html";

export class Source {
  constructor(private readonly directory: string) {}

  topic(page: string): Topic | undefined {
    const file = path.join(this.directory, `${page}.json`);
    return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as Topic) : undefined;
  }

  /** Pages below a folder of the download, sorted. */
  pagesIn(folder: string): string[] {
    const directory = path.join(this.directory, folder);
    const names = fs.existsSync(directory) ? (fs.readdirSync(directory, { recursive: true }) as string[]) : [];
    return names
      .filter((name) => name.endsWith(".json"))
      .map((name) => `${folder}/${name.replaceAll(path.sep, "/").slice(0, -".json".length)}`)
      .sort();
  }
}

export function guidePages(source: Source, release: string): Array<{ page: string; title: string }> {
  const known = guideTopics.map(({ page, title }) => ({ page: `${GUIDE_FOLDER}/${page}`, title }));
  const listed = new Set(known.map(({ page }) => page.toLowerCase()));
  const others = source.pagesIn(GUIDE_FOLDER)
    .filter((page) => !listed.has(page.toLowerCase()))
    .map((page) => ({ page, title: cleanText(source.topic(page)?.title ?? "") }));
  const taken = new Set<string>();
  const settings = source.pagesIn("swconst")
    .filter((page) => SETTINGS_PAGE.test(page))
    .map((page) => {
      // "ools > Evaluate": one title lost its first letter.
      const title = cleanText(source.topic(page)?.title ?? "").replace(/<\/?\w+>/g, "").replace(/^ools\b/, "Tools");
      const isTaken = taken.has(title);
      taken.add(title);
      return { page, title: isTaken ? `${title} (${path.posix.basename(page).replace(/\.html?$/, "")})` : title };
    });
  const notes = [RELEASE_NOTES, ...source.pagesIn("releases")].map((page) => ({
    page,
    title: `Release Notes ${/\d{4}$/.exec(page)?.[0] ?? release}`,
  }));
  const titles = new Set<string>();
  return [...known, ...others, ...settings, { page: FUNCTIONAL_CATEGORIES, title: "Functional Categories" }, ...notes].filter(
    ({ page, title }) => {
      const isNew = title !== "" && !titles.has(title.toLowerCase()) && source.topic(page) !== undefined;
      titles.add(title.toLowerCase());
      return isNew;
    },
  );
}
