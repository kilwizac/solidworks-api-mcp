import fs from "node:fs";

import { currentReplacements, isObsolete } from "./obsolete";
import { helpUrl, releaseOf, renderPage, splitSections } from "./render";
import type { DataStore } from "./store";
import type { SearchDocument, UsageRole } from "./types";
import { getString, oneLine } from "./util";

/** Members named on an interface or enum page as its source or users; the rest are a tool call away. */
const MAX_PAGE_USAGES = 8;

export interface MemberDetails {
  name: string;
  type: string;
  summary: string;
  obsolete?: true;
  superseded_by?: string[];
}

/** Puts together what a page says and what the corpus knows about its subject. */
export class Pages {
  constructor(private readonly store: DataStore) {}

  get release(): string {
    return releaseOf(this.store.index());
  }

  /** Marks an obsolete page as such, with the current ones to use instead. */
  status(doc: SearchDocument | undefined): { obsolete?: true; superseded_by?: string[] } {
    if (!doc || !isObsolete(getString(doc.summary))) {
      return {};
    }
    const replacements = currentReplacements(doc, (id) => this.store.page(id)?.doc);
    return { obsolete: true, ...(replacements.length > 0 ? { superseded_by: replacements } : {}) };
  }

  /** What to say about a page next to its content: whether it is obsolete, and where it is published. */
  facts(doc: SearchDocument | undefined): Record<string, unknown> {
    const url = doc && helpUrl(doc, this.release);
    return { ...this.status(doc), ...(url ? { url } : {}) };
  }

  /** A page's markdown as shown to readers, with every member listed on interface pages. */
  read(id: string): { doc: SearchDocument; path: string; content: string } | null {
    const found = this.store.page(id);
    if (!found) {
      return null;
    }
    const { doc, path } = found;
    const text = renderPage(fs.readFileSync(path, "utf8"));
    if (doc.type === "interface") {
      return { doc, path, content: this.withMembers(doc, text) };
    }
    const usedBy = doc.type === "enum" ? this.usageSection("Used by", getString(doc.title), ["accepts", "returns"]) : "";
    return { doc, path, content: `${text.trimEnd()}${usedBy}${this.guideSection(getString(doc.id))}\n` };
  }

  /** Guides that refer to a page's subject, as documents. */
  guidesOn(id: string): SearchDocument[] {
    const guides = this.store.guides();
    return (Object.hasOwn(guides, id) ? (guides[id] ?? []) : [])
      .map((title) => this.store.page(title)?.doc)
      .filter((doc): doc is SearchDocument => doc !== undefined);
  }

  guideSection(id: string): string {
    const lines = this.guidesOn(id).map((doc) => `- ${getString(doc.id)}`);
    return lines.length > 0 ? `\n\n## Guides\n\n${lines.join("\n")}` : "";
  }

  /** Members with a role towards an interface or enum, split into current and obsolete ones. */
  usagesOf(name: string, role: UsageRole): { current: SearchDocument[]; obsolete: SearchDocument[] } {
    const index = this.store.usages();
    const ids = Object.hasOwn(index, name) ? (index[name]?.[role] ?? []) : [];
    const docs = ids.map((id) => this.store.page(id)?.doc).filter((doc): doc is SearchDocument => doc !== undefined);
    const outdated = (doc: SearchDocument): boolean => isObsolete(getString(doc.summary));
    return { current: docs.filter((doc) => !outdated(doc)), obsolete: docs.filter(outdated) };
  }

  memberDetails(interfaceName: string, memberNames: readonly string[]): MemberDetails[] {
    return [...memberNames].sort().map((name) => {
      const doc = this.store.page(`${interfaceName}.${name}`)?.doc;
      return { name, type: getString(doc?.type), summary: oneLine(doc?.summary), ...this.status(doc) };
    });
  }

  private usageSection(heading: string, name: string, roles: readonly UsageRole[]): string {
    const found = [
      ...new Map(roles.flatMap((role) => this.usagesOf(name, role).current).map((doc) => [doc.id, doc])).values(),
    ];
    if (found.length === 0) {
      return "";
    }
    const lines = found.slice(0, MAX_PAGE_USAGES).map((doc) => `- \`${getString(doc.id)}\`: ${oneLine(doc.summary)}`);
    const rest = found.length - lines.length;
    return (
      `\n\n## ${heading}\n\n${lines.join("\n")}` +
      (rest > 0 ? `\n- and ${rest} more: solidworks_find_usages lists them` : "")
    );
  }

  /** An interface's page with what the corpus keeps elsewhere: how to get one, and every member. */
  private withMembers(doc: SearchDocument, text: string): string {
    const title = getString(doc.title);
    const members = this.memberDetails(title, this.store.catalog().memberNames(getString(doc.docset), title));
    const { intro, sections } = splitSections(text);
    // Most accessors are only names, which the next section describes; some say what to do besides.
    const accessors = /^- (?!`[^`]*`$)/m.test(sections.get("Accessors") ?? "") ? ["Accessors"] : [];
    const current = members.filter((member) => !member.obsolete);
    const listing = (heading: string, lines: string[]): string =>
      lines.length > 0 ? `\n\n## ${heading} (${lines.length})\n\n${lines.join("\n")}` : "";
    const described = (wanted: (member: MemberDetails) => boolean): string[] =>
      current.filter(wanted).map(({ name, summary }) => `- \`${name}\`: ${summary}`);
    const kept = (...headings: string[]): string =>
      headings.map((heading) => (sections.get(heading) ? `\n\n## ${heading}\n\n${sections.get(heading) ?? ""}` : "")).join("");
    return (
      intro +
      kept("Remarks", "Availability", ...accessors) +
      this.usageSection("How to get this object", title, ["returns"]) +
      listing("Properties", described(({ type }) => type === "property")) +
      listing("Methods", described(({ type }) => type !== "property")) +
      listing(
        "Obsolete members",
        members
          .filter((member) => member.obsolete)
          .map(({ name, superseded_by: instead }) =>
            instead ? `- \`${name}\`: use ${instead.map((id) => `\`${id}\``).join(" or ")}` : `- \`${name}\``,
          ),
      ) +
      kept("Examples", "See Also") +
      this.guideSection(title) +
      "\n"
    );
  }
}
