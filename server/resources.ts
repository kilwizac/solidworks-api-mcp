import type { Pages } from "./pages";
import type { DataStore } from "./store";
import { suggestNames } from "./suggest";
import { asRecord, getString } from "./util";

const URI_PREFIX = "solidworks://docs/";
const URI_TEMPLATE = `${URI_PREFIX}{id}`;
const MIME_TYPE = "text/markdown";
const MAX_COMPLETIONS = 100;

/**
 * The documentation as MCP resources, so people can browse and attach pages from
 * their client. The guides are listed; the other 15,000 pages are reached through
 * the URI template, whose `id` completes as you type.
 */
export class DocResources {
  constructor(
    private readonly store: DataStore,
    private readonly pages: Pages,
  ) {}

  list(): Record<string, unknown> {
    const guides = this.store
      .pageIds()
      .map((id) => this.store.page(id)?.doc)
      .filter((doc) => doc?.type === "pattern");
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
          title: "SOLIDWORKS API page",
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
    const page = this.pages.read(id);
    return page ? { contents: [{ uri, mimeType: MIME_TYPE, text: page.content }] } : null;
  }

  /** Page ids matching what has been typed so far, or null if `params` asks for nothing completable. */
  complete(params: Record<string, unknown>): Record<string, unknown> | null {
    const ref = asRecord(params.ref);
    const argument = asRecord(params.argument);
    const { name, value } = argument;
    if (ref.type !== "ref/resource" || ref.uri !== URI_TEMPLATE || name !== "id" || typeof value !== "string") {
      return null;
    }
    const matches = this.matchingIds(value.trim());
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
    const ids = this.store.pageIds();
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
