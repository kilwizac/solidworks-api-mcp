import type { RootIndex } from "./types";
import { asRecord, getString, isExamplePage } from "./util";

/** Turns corpus pages into what readers see, and tells where each page is published. */

const HELP_SITE = "https://help.solidworks.com/";
const DEFAULT_RELEASE = "2026";

/** Docset -> its folder on the help site and the assembly its pages are named after. */
const PUBLISHED: Record<string, { folder: string; assembly: string }> = {
  sldworksapi: { folder: "sldworksapi", assembly: "sldworks" },
  swconst: { folder: "swconst", assembly: "swconst" },
  swpublished: { folder: "swpublishedapi", assembly: "swpublished" },
  swcommands: { folder: "swcommands", assembly: "swcommands" },
  swdimxpert: { folder: "swdimxpertapi", assembly: "swdimxpert" },
  swmotionstudy: { folder: "swmotionstudyapi", assembly: "swmotionstudy" },
};

/** The SOLIDWORKS release a corpus documents. */
export function releaseOf(index: RootIndex): string {
  return getString(index.solidworks_version) || DEFAULT_RELEASE;
}

/** Where an example's help page (`Save_File_Example_VB.htm`) is published. */
export function exampleUrl(page: string, release: string): string {
  return `${HELP_SITE}${release}/english/api/sldworksapi/${encodeURI(page)}`;
}

/** Where a page is published. Guides say so themselves; the address of all others follows from their id. */
export function helpUrl(
  doc: { id?: unknown; docset?: unknown; type?: unknown; page?: unknown },
  release: string,
): string | undefined {
  if (typeof doc.page === "string") {
    return HELP_SITE + encodeURI(doc.page);
  }
  const docset = getString(doc.docset);
  const published = Object.hasOwn(PUBLISHED, docset) ? PUBLISHED[docset] : undefined;
  if (doc.type === "pattern" || !published) {
    return undefined;
  }
  const namespace = `SolidWorks.Interop.${published.assembly}`;
  return `${HELP_SITE}${release}/english/api/${published.folder}/${namespace}~${namespace}.${getString(doc.id).replace(".", "~")}.html`;
}

/** A page's markdown without its front matter, which only repeats the body. */
export function renderPage(source: string): string {
  return `${source.replace(/\r\n/g, "\n").replace(/^---\n[\s\S]*?\n---\n+/, "").trim()}\n`;
}

/** Splits a page into its introduction and its sections by heading (`Remarks`, ...). */
export function splitSections(markdown: string): { intro: string; sections: Map<string, string> } {
  // Headings inside fenced code are code.
  const parts = markdown.split(/(^```[\s\S]*?^```[ \t]*$)/m);
  const marked = parts.map((part) => (part.startsWith("```") ? part : part.replace(/^## /gm, "\u0000## "))).join("");
  const [intro = "", ...rest] = marked.split("\u0000");
  const sections = new Map(
    rest.map((section) => {
      const end = section.indexOf("\n");
      return [section.slice(3, end < 0 ? undefined : end).trim(), end < 0 ? "" : section.slice(end + 1).trim()] as const;
    }),
  );
  return { intro: intro.trim(), sections };
}

/** The JSON twin of a page, with its front matter reduced to what the body doesn't say. */
export function renderJsonPage(page: Record<string, unknown>, release: string): Record<string, unknown> {
  const { frontmatter, returns, examples, ...rest } = page;
  const { type, deprecated, categories, returns: returnType, since_version: since } = asRecord(frontmatter);
  return {
    ...(typeof type === "string" ? { type } : {}),
    ...(typeof deprecated === "boolean" ? { obsolete: deprecated } : {}),
    ...(typeof since === "string" && since !== "unknown" ? { since } : {}),
    ...rest,
    ...(typeof returnType === "string" ? { return_type: returnType } : {}),
    ...(typeof returns === "string" ? { returns } : {}),
    ...(Array.isArray(examples) ? { examples: describeExamples(examples, release) } : {}),
    ...(Array.isArray(categories) ? { categories } : {}),
  };
}

/**
 * A page's examples, each with the address of its help page and its code when we
 * have it. Entries that are really links to other API pages are left out.
 */
export function describeExamples(examples: readonly unknown[], release: string): Array<Record<string, unknown>> {
  return examples.flatMap((entry) => {
    const { href, code_blocks: code, ...rest } = asRecord(entry);
    const hasCode = Array.isArray(code) && code.length > 0;
    const isPage = isExamplePage(href);
    if (typeof href === "string" && !isPage && !hasCode) {
      return [];
    }
    return [{ ...rest, ...(isPage ? { url: exampleUrl(href, release) } : {}), ...(hasCode ? { code_blocks: code } : {}) }];
  });
}
