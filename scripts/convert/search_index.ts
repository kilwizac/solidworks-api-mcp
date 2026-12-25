import { cleanText } from "./prose";

/** The entries of `_search_index.json`. */

export interface SearchDocument {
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

const KEYWORD_STOPWORDS = new Set(
  ("a an and are as at be by class else enum event for from get gets if in interface into is method of on or property " +
    "set sets system that the then these this those to with").split(" "),
);

export function splitIdentifier(name: string): string[] {
  return name
    .replaceAll("_", " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .split(/\s+/)
    .filter((word) => word.length > 1);
}

export function keywordsFrom(...texts: string[]): string[] {
  const words = texts.flatMap((text) => text.split(/[^A-Za-z0-9_]+/)).map((word) => word.toLowerCase());
  return [...new Set(words.filter((word) => word.length > 1 && !KEYWORD_STOPWORDS.has(word)))];
}

/** The options a settings page is about, by their label in the dialog and by enum member. */
export function settingNames(body: string): string {
  const labels = Array.from(body.matchAll(/^\| ([^|]+) \|/gm), ([, label = ""]) => label.replace(/-{3,}/g, ""));
  const members = Array.from(body.matchAll(/_e\s*\.\s*sw(\w+)/g), ([, member = ""]) => member);
  return cleanText([...new Set([...labels, ...members])].join(" "));
}
