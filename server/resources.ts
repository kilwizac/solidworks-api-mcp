import type { DataStoreLike } from "./store";
import { suggestNames } from "./suggest";
import type { SolidWorksTools } from "./tools";
import { asRecord, getString } from "./util";

const URI_PREFIX = "solidworks://docs/";
const URI_TEMPLATE = `${URI_PREFIX}{id}`;
const MIME_TYPE = "text/markdown";
const MAX_COMPLETIONS = 100;
/** Cross-reference listings of up to 650 KB: readable by URI, but not something to offer for attaching. */
const UNLISTED_PAGES = new Set(["Examples Index", "Examples to Members"]);

/**
 * The documentation as MCP resources, so people can browse and attach pages from
 * their client. The guides are listed; the other 14,000 pages are reached through
 * the URI template, whose `id` completes as you type.
 */
export class DocResources {
  constructor(
    private readonly store: DataStoreLike,
    private readonly tools: SolidWorksTools,
  ) {}

  list(): Record<string, unknown> {
    const guides = (this.store.page_ids?.() ?? [])
      .map((id) => this.store.resolve_page?.(id)?.doc)
      .filter((doc) => doc?.type === "pattern" && !UNLISTED_PAGES.has(getString(doc.id)));
    return {
      resources: guides.map((doc) => ({
        uri: URI_PREFIX + encodeURIComponent(getString(doc?.id)),
        name: getString(doc?.id),
        title: getString(doc?.title),
        description: getString(doc?.summary),
        mimeType: MIME_TYPE,
      })),
    };
  }

  templates(): Record<string, unknown> {
    return {
      resourceTemplates: [
        {
          uriTemplate: URI_TEMPLATE,
          name: "solidworks-page",
          title: "SolidWorks API page",
          description:
            "Any documentation page: an interface with all its members ('ISketchManager'), a member " +
            "('IModelDocExtension.SelectByID2'), an enum ('swSelectType_e') or a guide.",
          mimeType: MIME_TYPE,
        },
      ],
    };
  }

  /** The page behind `uri`, or null if there is none. */
  read(uri: string): Record<string, unknown> | null {
    if (!uri.startsWith(URI_PREFIX)) {
      return null;
    }
    let id: string;
    try {
      id = decodeURIComponent(uri.slice(URI_PREFIX.length));
    } catch {
      return null;
    }
    const page = this.tools.page(id);
    return page ? { contents: [{ uri, mimeType: MIME_TYPE, text: page.content }] } : null;
  }

  /** Page ids matching what has been typed so far, or null if `params` names nothing completable. */
  complete(params: Record<string, unknown>): Record<string, unknown> | null {
    const ref = asRecord(params.ref);
    const argument = asRecord(params.argument);
    if (ref.type !== "ref/resource" || ref.uri !== URI_TEMPLATE || argument.name !== "id") {
      return null;
    }
    const matches = this.matchingIds(getString(argument.value).trim());
    return {
      completion: {
        values: matches.slice(0, MAX_COMPLETIONS),
        total: matches.length,
        hasMore: matches.length > MAX_COMPLETIONS,
      },
    };
  }

  /** Ids starting with `typed`, then ids containing it, then close spellings; shorter ones first. */
  private matchingIds(typed: string): string[] {
    const ids = this.store.page_ids?.() ?? [];
    const needle = typed.toLowerCase();
    const starting: string[] = [];
    const containing: string[] = [];
    for (const id of ids) {
      const position = id.toLowerCase().indexOf(needle);
      if (position === 0) {
        starting.push(id);
      } else if (position > 0) {
        containing.push(id);
      }
    }
    const byLength = (left: string, right: string): number =>
      left.length - right.length || left.localeCompare(right, "en");
    const matches = [...starting.sort(byLength), ...containing.sort(byLength)];
    return matches.length > 0 ? matches : suggestNames(typed, ids);
  }
}
