import fs from "node:fs";
import path from "node:path";

import { Catalog } from "./catalog";
import { SearchEngine, type SearchFilters } from "./search";
import type {
  DocFormat,
  EnumMemberIndex,
  ExampleEntry,
  GuideIndex,
  RootIndex,
  SearchDocument,
  SearchResult,
  UsageIndex,
} from "./types";
import { asRecord, asStringList, getString, loadJson, resolveWithinRoot, stripNamespace } from "./util";

/** The documentation on disk: its indexes, each read once when first needed, and where its pages are. */
export class DataStore {
  private rootIndex: RootIndex | null = null;
  private names: Catalog | null = null;
  private documentList: SearchDocument[] | null = null;
  private pages: Map<string, SearchDocument> | null = null;
  private categoryNames: string[] | null = null;
  private readonly derivedIndexes = new Map<string, unknown>();
  private engine: SearchEngine | null = null;
  private exampleEngine: SearchEngine | null = null;

  constructor(readonly root: string) {}

  index(): RootIndex {
    this.rootIndex ??= asRecord(loadJson(path.join(this.root, "_index.json"))) as RootIndex;
    return this.rootIndex;
  }

  catalog(): Catalog {
    this.names ??= new Catalog(this.index());
    return this.names;
  }

  private documents(): SearchDocument[] {
    if (!this.documentList) {
      const { documents } = asRecord(loadJson(path.join(this.root, "_search_index.json")));
      this.documentList = (Array.isArray(documents) ? documents : []).filter(
        (entry): entry is SearchDocument => Boolean(entry) && typeof entry === "object",
      );
    }
    return this.documentList;
  }

  /** An index made by scripts/build_derived_indexes.ts; another data root may lack it. */
  private derived(name: string): unknown {
    if (!this.derivedIndexes.has(name)) {
      const file = path.join(this.root, name);
      this.derivedIndexes.set(name, fs.existsSync(file) ? loadJson(file) : undefined);
    }
    return this.derivedIndexes.get(name);
  }

  /** Published examples and the members they use. */
  private examples(): ExampleEntry[] {
    const examples = this.derived("_examples.json");
    return Array.isArray(examples) ? (examples as ExampleEntry[]) : [];
  }

  /** Which members return, take or refer to each interface and enum. */
  usages(): UsageIndex {
    return asRecord(this.derived("_usages.json")) as UsageIndex;
  }

  /** Which guides refer to each member, interface and enum. */
  guides(): GuideIndex {
    return asRecord(this.derived("_guides.json")) as GuideIndex;
  }

  /** Every enum's members with their numeric values. */
  enumMembers(): EnumMemberIndex {
    return asRecord(this.derived("_enum_members.json")) as EnumMemberIndex;
  }

  /** Every category documents are tagged with. */
  categories(): string[] {
    this.categoryNames ??= [...new Set(this.documents().flatMap((doc) => asStringList(doc.categories)))].sort();
    return this.categoryNames;
  }

  private pagesById(): Map<string, SearchDocument> {
    this.pages ??= new Map(
      this.documents()
        .filter((doc) => getString(doc.id) !== "")
        .map((doc) => [getString(doc.id).toLowerCase(), doc] as const),
    );
    return this.pages;
  }

  /**
   * The document with this id, and its markdown file. Also accepts `IFoo::Bar`, a
   * namespace in front, and names without their `I`, as in VBA.
   */
  page(id: string): { doc: SearchDocument; path: string } | null {
    const pages = this.pagesById();
    const bare = stripNamespace(id).replace("::", ".").toLowerCase();
    const doc = pages.get(id.trim().toLowerCase()) ?? pages.get(bare) ?? pages.get(`i${bare}`) ?? pages.get(`${bare}_e`);
    const file = doc && this.pagePath(getString(doc.docset), getString(doc.path));
    return doc && file ? { doc, path: file } : null;
  }

  pageIds(): string[] {
    return Array.from(this.pagesById().values(), (doc) => getString(doc.id));
  }

  /** Where a page is on disk, or null if there is no name or it would lead out of the data root. */
  pagePath(docset: string, file: string, format: DocFormat = "markdown"): string | null {
    return file ? resolveWithinRoot(this.root, relativePagePath(docset, file, format)) : null;
  }

  private searchEngine(): SearchEngine {
    this.engine ??= new SearchEngine(this.documents(), { enumMembers: this.enumMembers(), examples: this.examples() });
    return this.engine;
  }

  search(query: string, filters: SearchFilters = {}): SearchResult[] {
    return this.searchEngine().search(query, filters);
  }

  /** Published examples whose title matches the query, best first. */
  searchExamples(query: string): ExampleEntry[] {
    const examples = this.examples();
    this.exampleEngine ??= new SearchEngine(examples.map(({ title }, position) => ({ title, type: "example", position })));
    return this.exampleEngine.search(query).flatMap(({ doc }) => examples[Number(doc.position)] ?? []);
  }

  /** Builds what the first query would otherwise wait for. */
  warmup(): void {
    this.catalog();
    this.searchEngine();
  }
}

/** A page's file relative to the data root. Each markdown page has a JSON twin under `json/`. */
export function relativePagePath(docset: string, file: string, format: DocFormat): string {
  return format === "json" ? `json/${docset}/${file.replace(/\.md$/, ".json")}` : `${docset}/${file}`;
}
