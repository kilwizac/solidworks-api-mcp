import fs from "node:fs";
import path from "node:path";

import { catalogFor } from "./catalog";
import { SearchEngine } from "./search";
import type {
  DocFormat,
  EnumMemberIndex,
  ExampleEntry,
  RootIndex,
  SearchDocument,
  SearchIndex,
  SearchResult,
  UsageIndex,
} from "./types";
import {
  asRecord,
  asStringList,
  getString,
  load_json,
  parse_limit,
  resolve_within_root,
  stripNamespace,
} from "./util";

export const _EXAMPLE_MEMBER_RE = /^- `([^`]+)`/;

export interface SearchOptions {
  docset?: string | undefined;
  fmt?: DocFormat | undefined;
  doc_type?: string | undefined;
  interface?: string | undefined;
  categories?: Iterable<string> | undefined;
  limit?: unknown;
}

/** What the tool layer needs from a docs store (implemented by DataStore and by test fakes). */
export interface DataStoreLike {
  /** Data root; resolved doc paths are reported relative to it. */
  readonly root: string;
  index(): RootIndex;
  json_index(): RootIndex;
  examples_map(): Record<string, string[]>;
  progguide_titles(): Record<string, Record<string, unknown>>;
  resolve_member_path(
    interfaceName: string | undefined,
    memberName: string | undefined,
    docset: string,
    format: DocFormat,
  ): string | null;
  resolve_interface_path(
    interfaceName: string | undefined,
    docset: string,
    format: DocFormat,
  ): string | null;
  resolve_enum_path(enumName: string | undefined, docset: string, format: DocFormat): string | null;
  search_api_scored(query: string, options?: SearchOptions): SearchResult[];
  /** Optional: the document with this search-hit id (or a variant spelling of it) and its markdown file. */
  resolve_page?(id: string): { doc: SearchDocument; path: string } | null;
  /** Optional: ids to suggest from when `resolve_page` finds nothing. */
  page_ids?(): string[];
  /** Optional: every category documents are tagged with. */
  categories?(): string[];
  /** Optional: published examples whose title matches the query, best first. */
  search_examples?(query: string): ExampleEntry[];
  /** Optional: which members return, take or refer to each interface and enum. */
  usages?(): UsageIndex;
  /** Optional: every enum's members with their numeric values. */
  enum_members?(): EnumMemberIndex;
  /** Optional: pre-build lazy structures so the first query is fast. */
  warmup?(): void;
}

export class DataStore implements DataStoreLike {
  readonly root: string;

  private _index: RootIndex | null = null;
  private _search: SearchIndex | null = null;
  private _json_index: RootIndex | null = null;
  private _examples_map: Record<string, string[]> | null = null;
  private _progguide_titles: Record<string, SearchDocument> | null = null;
  private _pages: Map<string, SearchDocument> | null = null;
  private _categories: string[] | null = null;
  private _examples: ExampleEntry[] | null = null;
  private _enum_members: EnumMemberIndex | null = null;
  private _usages: UsageIndex | null = null;
  private _engine: SearchEngine | null = null;
  private _example_engine: SearchEngine | null = null;

  constructor(root: string) {
    this.root = root;
  }

  index(): RootIndex {
    this._index ??= asRecord(load_json(path.join(this.root, "_index.json"))) as RootIndex;
    return this._index;
  }

  search(): SearchIndex {
    this._search ??= asRecord(
      load_json(path.join(this.root, "_search_index.json")),
    ) as SearchIndex;
    return this._search;
  }

  json_index(): RootIndex {
    this._json_index ??= asRecord(
      load_json(path.join(this.root, "json", "_index.json")),
    ) as RootIndex;
    return this._json_index;
  }

  /** A derived index (see scripts/build_derived_indexes.ts); custom data roots may lack it. */
  private _derived(name: string): unknown {
    const file = path.join(this.root, name);
    return fs.existsSync(file) ? load_json(file) : undefined;
  }

  examples(): ExampleEntry[] {
    if (this._examples === null) {
      const examples = this._derived("_examples.json");
      this._examples = Array.isArray(examples) ? (examples as ExampleEntry[]) : [];
    }
    return this._examples;
  }

  usages(): UsageIndex {
    this._usages ??= asRecord(this._derived("_usages.json")) as UsageIndex;
    return this._usages;
  }

  enum_members(): EnumMemberIndex {
    this._enum_members ??= asRecord(this._derived("_enum_members.json")) as EnumMemberIndex;
    return this._enum_members;
  }

  private pages(): Map<string, SearchDocument> {
    this._pages ??= new Map(
      this._search_docs()
        .filter((doc) => getString(doc.id) !== "")
        .map((doc) => [getString(doc.id).toLowerCase(), doc] as const),
    );
    return this._pages;
  }

  /** Also accepts `IFoo::Bar`, a namespace in front, and names without their `I`, as in VBA. */
  private find_page(id: string): SearchDocument | undefined {
    const pages = this.pages();
    const bare = stripNamespace(id).replace("::", ".").toLowerCase();
    return pages.get(id.trim().toLowerCase()) ?? pages.get(bare) ?? pages.get(`i${bare}`) ?? pages.get(`${bare}_e`);
  }

  resolve_page(id: string): { doc: SearchDocument; path: string } | null {
    const doc = this.find_page(id);
    const file = this._full_doc_path(getString(doc?.path), getString(doc?.docset), "markdown");
    return doc && file ? { doc, path: file } : null;
  }

  page_ids(): string[] {
    return Array.from(this.pages().values(), (doc) => getString(doc.id));
  }

  categories(): string[] {
    this._categories ??= [
      ...new Set(this._search_docs().flatMap((doc) => asStringList(doc.categories))),
    ].sort();
    return this._categories;
  }

  search_examples(query: string): ExampleEntry[] {
    const examples = this.examples();
    this._example_engine ??= new SearchEngine(
      examples.map(({ title }, position) => ({ title, type: "example", position })),
    );
    return this._example_engine
      .search(query)
      .flatMap(({ doc }) => examples[Number(doc.position)] ?? []);
  }

  /** Maps `Interface.Member` to the titles of programming-guide examples that use it. */
  examples_map(): Record<string, string[]> {
    if (this._examples_map !== null) {
      return this._examples_map;
    }

    const mappingPath = path.join(
      this.root,
      "json",
      "sldworksapi",
      "patterns",
      "examples-to-members.json",
    );
    if (!fs.existsSync(mappingPath)) {
      this._examples_map = {};
      return this._examples_map;
    }

    const mapping = new Map<string, string[]>();
    let currentTitle: string | null = null;
    for (const line of asStringList(asRecord(load_json(mappingPath)).body)) {
      if (line.startsWith("## ")) {
        currentTitle = line.slice(3).trim();
        continue;
      }
      const member = _EXAMPLE_MEMBER_RE.exec(line)?.[1];
      if (member && currentTitle) {
        const titles = mapping.get(member);
        if (titles) {
          titles.push(currentTitle);
        } else {
          mapping.set(member, [currentTitle]);
        }
      }
    }

    this._examples_map = Object.fromEntries(mapping);
    return this._examples_map;
  }

  progguide_titles(): Record<string, SearchDocument> {
    if (this._progguide_titles !== null) {
      return this._progguide_titles;
    }
    const titles = new Map<string, SearchDocument>();
    for (const doc of this._search_docs()) {
      const title = getString(doc.title);
      if (doc.docset === "progguide" && title) {
        titles.set(title, doc);
      }
    }
    this._progguide_titles = Object.fromEntries(titles);
    return this._progguide_titles;
  }

  private _full_doc_path(
    relativePath: string | undefined,
    docset: string,
    format: DocFormat,
  ): string | null {
    if (!relativePath) {
      return null;
    }
    if (format === "json") {
      return resolve_within_root(this.root, relativePath);
    }
    return resolve_within_root(this.root, docset, relativePath);
  }

  private _catalog(format: DocFormat) {
    return catalogFor(format === "json" ? this.json_index() : this.index());
  }

  resolve_member_path(
    interfaceName: string | undefined,
    memberName: string | undefined,
    docset: string,
    format: DocFormat,
  ): string | null {
    const member = this._catalog(format).findMember(docset, interfaceName, memberName);
    return this._full_doc_path(member?.file, docset, format);
  }

  resolve_interface_path(
    interfaceName: string | undefined,
    docset: string,
    format: DocFormat,
  ): string | null {
    const found = this._catalog(format).findInterface(docset, interfaceName);
    return this._full_doc_path(getString(found?.entry.file) || undefined, docset, format);
  }

  resolve_enum_path(enumName: string | undefined, docset: string, format: DocFormat): string | null {
    const found = this._catalog(format).findEnum(docset, enumName);
    return this._full_doc_path(found?.file, docset, format);
  }

  private _search_docs(): SearchDocument[] {
    const { documents } = this.search();
    if (!Array.isArray(documents)) {
      return [];
    }
    return documents.filter(
      (entry): entry is SearchDocument => Boolean(entry) && typeof entry === "object",
    );
  }

  private engine(): SearchEngine {
    this._engine ??= new SearchEngine(this._search_docs(), {
      enumMembers: this.enum_members(),
      examples: this.examples(),
    });
    return this._engine;
  }

  warmup(): void {
    this.index();
    this.engine();
  }

  search_api_scored(query: string, options: SearchOptions = {}): SearchResult[] {
    const hits = this.engine().search(
      query,
      {
        docset: options.docset,
        docType: options.doc_type,
        interfaceName: options.interface,
        categories: options.categories,
      },
      parse_limit(options.limit, null),
    );
    return options.fmt === "json"
      ? hits.map((hit) => ({ ...hit, doc: { ...hit.doc, path: jsonPagePath(hit.doc) } }))
      : hits;
  }
}

/** The JSON twin of a markdown page, relative to the data root. */
function jsonPagePath(doc: SearchDocument): string {
  return `json/${getString(doc.docset)}/${getString(doc.path).replace(/\.md$/, ".json")}`;
}
