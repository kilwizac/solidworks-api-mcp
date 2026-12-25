import type { SearchDocument } from "./types";
import { getString } from "./util";

/** The docs mark superseded members with a summary like "Obsolete. Superseded by ...". */
const OBSOLETE_RE = /^\s*(?:obsoleted?\b|not supported in SOLIDWORKS \d+ and later\b)|\bobsolete and has not been superseded\b/i;
/** What follows "Superseded by" (which the docs also misspell) or "Obsolete. See", up to the end of the sentence. */
const SUPERSEDED_RE = /(?:\bsup\w*eded(?: by)?\b|\bobsolete\. see\b)\s*([\s\S]*?)(?:\.\s|\.?\s*$)/i;
const REFERENCE_RE = /\b(?:([A-Z]\w*)\s*(?:::|\.)\s*(\w+)|([ID][A-Z]\w+))/g;
/** Longer chains than this don't exist; the limit only guards against cycles. */
const MAX_STEPS = 12;
const MAX_VERSIONS_AHEAD = 6;

export function isObsolete(summary: string): boolean {
  return OBSOLETE_RE.test(summary);
}

/** Ids named as replacements in the summary of an obsolete page (`IModelDocExtension.SelectByID2`). */
function namedReplacements(summary: string): string[] {
  const text = SUPERSEDED_RE.exec(summary)?.[1] ?? "";
  return Array.from(text.matchAll(REFERENCE_RE), ([, owner, member, page]) => page ?? `${owner}.${member}`);
}

/** Later versions of the same member (`DeleteFaces5` for `DeleteFaces3`), newest first. */
function laterVersions(id: string, resolve: (id: string) => SearchDocument | undefined): SearchDocument[] {
  const [, name = id, version] = /^(.*?)(\d*)$/.exec(id) ?? [];
  const first = Number(version || 1) + 1;
  return Array.from({ length: MAX_VERSIONS_AHEAD }, (_, index) => resolve(`${name}${first + index}`))
    .filter((doc) => doc !== undefined)
    .reverse();
}

/**
 * The current pages to use instead of an obsolete one. Follows the chain when a
 * replacement is itself obsolete (OpenDoc -> OpenDoc2 -> ... -> OpenDoc6), and
 * leaves out names the documentation doesn't have. Where the summary names
 * nothing usable, falls back to a later version of the same member.
 */
export function currentReplacements(
  doc: SearchDocument,
  resolve: (id: string) => SearchDocument | undefined,
): string[] {
  const seen = new Set<SearchDocument>([doc]);
  const current: string[] = [];
  let frontier = [doc];
  for (let step = 0; step < MAX_STEPS && frontier.length > 0; step += 1) {
    const next: SearchDocument[] = [];
    for (const page of frontier) {
      for (const id of namedReplacements(getString(page.summary))) {
        // Some references leave out the I ("SketchManager::CreateLine").
        const replacement = resolve(id) ?? resolve(`I${id}`);
        if (!replacement || seen.has(replacement)) {
          continue;
        }
        seen.add(replacement);
        if (isObsolete(getString(replacement.summary))) {
          next.push(replacement);
        } else {
          current.push(getString(replacement.id));
        }
      }
    }
    frontier = next;
  }
  if (current.length === 0) {
    const later = laterVersions(getString(doc.id), resolve).find((page) => !isObsolete(getString(page.summary)));
    return later ? [getString(later.id)] : [];
  }
  return current;
}
