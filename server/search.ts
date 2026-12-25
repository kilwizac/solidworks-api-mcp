import { currentReplacements, isObsolete } from "./obsolete";
import type { EnumMemberIndex, ExampleEntry, SearchDocument, SearchResult } from "./types";
import { LruCache, asStringList, cacheKey, eventOf, getString } from "./util";

/**
 * Relevance engine for the API corpus: a field-weighted BM25 ranking over
 * identifier-aware terms.
 *
 * - Text is split on camelCase / digit boundaries (`SelectByID2` ->
 *   `select`, `id`, `2`) and every multi-part identifier also keeps a whole
 *   `#selectbyid2` term, so exact API names outrank their fragments.
 * - Plain words are lightly stemmed and stopwords are dropped, so natural
 *   language queries ("how do I create an extrusion feature") don't match on
 *   `i`, `do`, `an`, ...
 * - Query terms also match longer words by prefix and a few domain synonyms,
 *   at reduced weight. An identifier also matches its numbered versions
 *   (`SaveAs` -> `SaveAs3`) at full weight.
 * - Members documented as obsolete rank below current ones, and pass their
 *   score on to the member that replaces them.
 * - A phrase that spells out an interface ("custom property manager") finds it.
 * - An exact match on a member's name or `Interface.Member` is always on top.
 * - The titles of published examples ("Save File as PDF") are indexed on the
 *   members they use, and members used by more examples rank slightly higher.
 *   Both count for every numbered version of a member.
 * - Naming an enum member (`swDocPART`) finds the enum that defines it.
 */

const FIELD_WEIGHTS = {
  title: 6,
  interface: 3,
  summary: 1.5,
  parameters: 1,
  categories: 1,
  keywords: 0.4,
  details: 0.8,
  type: 0.3,
  examples: 1,
} as const;

/** How strongly usage in published examples lifts a member. */
const USAGE_WEIGHT = 0.16;

const BM25_K1 = 1.2;
const BM25_B = 0.3;
const PREFIX_WEIGHT = 0.35;
const SYNONYM_WEIGHT = 0.6;
const ALIAS_WEIGHT = 0.8;
const BRIDGE_WEIGHT = 0.7;
const MIN_PREFIX_LENGTH = 4;
const MAX_PREFIX_EXPANSIONS = 30;
const MAX_PREFIX_EXTRA_CHARS = 6;
const EXACT_NAME_BONUS = 10;
const CONCEPT_BONUS = 12;
const PHRASE_BONUS = 12;
const MAX_PHRASE_WORDS = 4;
const MAX_EXACT_NAME_MATCHES = 8;
/** Score multiplier for members whose name is the query's words joined up ("create mate"). */
const SPELLED_NAME_FACTOR = 1.35;
const EXACT_QUALIFIED_BONUS = 25;
/** Score multiplier (and exact-match bonus multiplier) for obsolete members. */
const OBSOLETE_FACTOR = 0.5;
/** Score multiplier for `IGetFaces` next to `GetFaces`: the same thing for unmanaged C++. */
const TWIN_FACTOR = 0.7;
/** Score multiplier for the pages on system options and document properties, which mention nearly everything. */
const SETTINGS_FACTOR = 0.6;
const SETTINGS_QUERY_RE = /\b(?:options?|settings?|preferences?|document propert(?:y|ies))\b/i;
/** Share of an obsolete member's score that its current replacement gets at least. */
const REPLACEMENT_FACTOR = 0.85;
const RESULT_CACHE_SIZE = 256;
const MAX_CACHED_RESULTS = 200;

const STOPWORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "could", "do", "does", "for", "from",
  "how", "in", "into", "is", "it", "me", "my", "of", "on", "or", "should", "that", "the", "there",
  "this", "to", "use", "using", "via", "way", "we", "what", "when", "where", "which", "with",
  "would", "you", "your", "about", "also", "any", "been", "between", "but", "each", "has", "have",
  "if", "its", "not", "one", "than", "their", "them", "then", "these", "those", "two", "was",
  "were", "will",
]);

/** Stopwords that also occur inside API names (`SaveAs`, `SelectByID`), unlike "I", "the" or "how". */
const NAME_STOPWORDS = new Set([
  "and", "as", "at", "by", "for", "from", "in", "into", "is", "not", "of", "on", "or", "to", "with",
]);

/** Words treated as near-equivalent in SolidWorks API vocabulary (matched at reduced weight). */
const SYNONYM_GROUPS: string[][] = [
  ["extrusion", "extrude", "boss"],
  ["revolve", "revolution"],
  ["create", "insert", "add"],
  ["remove", "delete"],
  ["save", "export"],
  ["rebuild", "regenerate"],
  ["open", "load"],
  ["mate", "constraint"],
  ["dimension", "measure"],
  ["hide", "suppress"],
  ["suppress", "unsuppress"],
  ["document", "doc"],
  ["configuration", "config"],
];

/**
 * What the API calls things people ask for in other words (matched at reduced
 * weight). Only for the word as typed: "draw" is a verb, "drawing" a document.
 */
const EVERYDAY_WORDS: ReadonlyMap<string, readonly string[]> = new Map([
  ["draw", ["create"]],
  ["change", ["set"]],
  ["modify", ["set", "edit"]],
  ["update", ["set", "rebuild"]],
  ["rename", ["name"]],
  ["file", ["document"]],
  ["message", ["msg"]],
  ["picture", ["bitmap", "bmp"]],
  ["image", ["bitmap", "bmp"]],
  ["screenshot", ["bitmap", "bmp"]],
  ["traverse", ["next", "first"]],
  ["iterate", ["next", "first"]],
  ["loop", ["next", "first"]],
  ["switch", ["activate", "show"]],
  ["apply", ["set"]],
  ["quit", ["exit"]],
  ["bom", ["bill", "materials"]],
  ["stp", ["step"]],
  ["igs", ["iges"]],
  // Selections are entities, or just objects, whatever they are of.
  ["face", ["entity", "object"]],
  ["edge", ["entity", "object"]],
  ["vertex", ["entity", "object"]],
]);

/** Words the API abbreviates in names, by stem. */
const ABBREVIATIONS: ReadonlyMap<string, string> = new Map([
  ["mgr", "manager"],
  ["doc", "document"],
  ["config", "configuration"],
]);

/** Verbs that ask for a thing itself, so the rest of the query is its name. */
const GENERIC_VERBS = new Set(["get", "read", "find", "access", "need"]);
/** Verbs that ask for a member doing something, rather than for the thing named. */
const ACTION_VERBS = new Set(["creat", "add", "insert", "draw", "mak", "set", "chang", "delet", "remov", "edit", "hid", "show"]);

const WORD_RE = /[A-Za-z0-9]+/g;
const PART_RE = /[A-Z]+(?![a-z])|[A-Z]?[a-z]+|[0-9]+/g;
/** Nouns that look like a form of a verb: a drawing is a document, not an act of drawing. */
const UNSTEMMED = new Set(["drawing"]);

/** Conservative suffix stripping: plurals, -ing, -ed, a trailing -e and -ion after ct/ss. */
export function stem(word: string): string {
  if (word.length <= 3 || /\d/.test(word)) {
    return word;
  }
  let w = word;
  if (w.endsWith("ies") && w.length > 4) {
    w = `${w.slice(0, -3)}y`;
  } else if (w.endsWith("sses")) {
    w = w.slice(0, -2);
  } else if (/(xes|zes|ches|shes)$/.test(w)) {
    w = w.slice(0, -2);
  } else if (w.endsWith("s") && !/(ss|us|is)$/.test(w)) {
    w = w.slice(0, -1);
  }
  if (UNSTEMMED.has(w)) {
    return w;
  }
  if (w.length > 5 && w.endsWith("ing")) {
    w = w.slice(0, -3);
    if (/([^aeiouls])\1$/.test(w)) {
      w = w.slice(0, -1);
    }
  } else if (w.length > 4 && w.endsWith("ed")) {
    w = w.slice(0, -2);
    if (/([^aeiouls])\1$/.test(w)) {
      w = w.slice(0, -1);
    }
  }
  if (w.length > 4 && w.endsWith("e")) {
    w = w.slice(0, -1);
  }
  // selection -> select, suppression -> suppress
  if (/[a-z]{2}(ct|ss)ion$/.test(w)) {
    w = w.slice(0, -3);
  }
  return w;
}

/**
 * Breaks text into index/query terms. Multi-part identifiers contribute a
 * `#whole` term plus their stemmed parts; ordinary words contribute their stem.
 */
export function analyze(text: string | null | undefined, keepStopwords = false): string[] {
  if (!text) {
    return [];
  }
  const terms: string[] = [];
  for (const raw of text.match(WORD_RE) ?? []) {
    const parts = raw.match(PART_RE) ?? [];
    if (parts.length > 1) {
      terms.push(`#${raw.toLowerCase()}`);
    }
    for (const part of parts) {
      const lower = part.toLowerCase();
      if (!keepStopwords && (STOPWORDS.has(lower) || /^[a-z]$/.test(lower))) {
        continue;
      }
      terms.push(stem(lower));
    }
  }
  return terms;
}

/** Lowercase letters and digits only: `IModelDoc2.Select` -> `imodeldoc2select`. */
function normalizeName(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const SYNONYMS: ReadonlyMap<string, readonly string[]> = (() => {
  const map = new Map<string, string[]>();
  for (const group of SYNONYM_GROUPS) {
    const stems = group.map((word) => stem(word));
    for (const term of stems) {
      const others = stems.filter((other) => other !== term);
      map.set(term, [...(map.get(term) ?? []), ...others]);
    }
  }
  return map;
})();

export interface SearchFilters {
  docset?: string | undefined;
  docType?: string | undefined;
  interfaceName?: string | undefined;
  categories?: Iterable<string> | undefined;
}

export interface SearchSignals {
  enumMembers?: EnumMemberIndex | undefined;
  examples?: readonly ExampleEntry[] | undefined;
}

interface Posting {
  docs: number[];
  weights: number[];
}

interface QueryVariant {
  term: string;
  weight: number;
}

/** One distinct query term plus other words for it and identifier forms it may be part of (`#saveas` for "save as"). */
interface QueryTermGroup {
  term: string;
  bridges: string[];
  /** Stems of other words for the same thing. */
  aliases: string[];
}

/**
 * Turns a query into its distinct terms. Dropped stopwords are not lost: they
 * are glued to their neighbouring word as an alternative identifier form.
 */
function queryTermGroups(query: string): QueryTermGroup[] {
  const words = query.match(WORD_RE) ?? [];
  const groups = new Map<string, QueryTermGroup>();
  const add = (term: string, bridges: string[], aliases: readonly string[] = []): QueryTermGroup => {
    const group = groups.get(term) ?? { term, bridges: [], aliases: [] };
    group.bridges.push(...bridges);
    group.aliases.push(...aliases.map(stem));
    groups.set(term, group);
    return group;
  };

  let pendingBridges: string[] = [];
  let previous: { lower: string; group: QueryTermGroup } | null = null;
  words.forEach((raw, index) => {
    const lower = raw.toLowerCase();
    const terms = analyze(raw);
    const first = terms[0];
    if (first === undefined) {
      if (!NAME_STOPWORDS.has(lower)) {
        return;
      }
      const next = words[index + 1];
      if (previous) {
        previous.group.bridges.push(`#${previous.lower}${lower}`);
      }
      if (next) {
        pendingBridges.push(`#${lower}${next.toLowerCase()}`);
      }
      return;
    }
    const group = add(first, pendingBridges, EVERYDAY_WORDS.get(lower));
    pendingBridges = [];
    for (const term of terms.slice(1)) {
      add(term, []);
    }
    previous = { lower, group };
  });

  if (groups.size === 0) {
    // Nothing but stopwords ("how to"): fall back to matching them literally.
    for (const term of analyze(query, true)) {
      add(term, []);
    }
  }
  return Array.from(groups.values());
}

/** The words of a name or phrase as one key, whatever abbreviation or version of the name is used. */
function phraseKey(terms: readonly string[]): string {
  return terms
    .filter((term) => !term.startsWith("#") && !/^\d+$/.test(term))
    .map((term) => ABBREVIATIONS.get(term) ?? term)
    .join(" ")
    .replace(/ featur data$/, "");
}

function pushIndexed<T>(map: Map<string, T[]>, key: string, value: T): void {
  const existing = map.get(key);
  if (existing) {
    existing.push(value);
  } else {
    map.set(key, [value]);
  }
}

/** `IModelDocExtension.SaveAs3` -> `imodeldocextension.saveas`: one key for all versions of a member. */
function familyKey(qualifiedName: string): string {
  return qualifiedName.toLowerCase().replace(/\d+$/, "");
}

/**
 * Titles of the examples that use each member family (and each interface), one
 * per topic rather than per language.
 */
function exampleTopics(examples: readonly ExampleEntry[]): Map<string, Set<string>> {
  const topics = new Map<string, Set<string>>();
  for (const { title, members } of examples) {
    const topic = title.replace(/\s*\([^)]*\)\s*$/, "").toLowerCase();
    const keys = members.flatMap((member) => [member, member.split(".")[0] ?? member]);
    for (const key of new Set(keys.map(familyKey))) {
      const existing = topics.get(key);
      if (existing) {
        existing.add(topic);
      } else {
        topics.set(key, new Set([topic]));
      }
    }
  }
  return topics;
}

export class SearchEngine {
  private readonly docs: readonly SearchDocument[];
  private readonly postings = new Map<string, Posting>();
  private readonly stemVocabulary: string[] = [];
  private readonly identifierVocabulary: string[] = [];
  private readonly lengthNorm: Float64Array;
  private readonly docsets: string[];
  private readonly types: string[];
  private readonly interfacesLower: string[];
  /** For event handlers, the interface whose objects raise the event. */
  private readonly sourcesLower = new Map<number, string>();
  private readonly categorySets: Array<ReadonlySet<string>>;
  private readonly obsolete: Uint8Array;
  private readonly byName = new Map<string, number[]>();
  private readonly byQualifiedName = new Map<string, number[]>();
  private readonly byConcept = new Map<string, number[]>();
  /** Interfaces by the stems of their words: `mass property` -> IMassProperty, IMassProperty2. */
  private readonly byPhrase = new Map<string, number[]>();
  private readonly byUnversionedName = new Map<string, number[]>();
  private readonly byEnumMember = new Map<string, { doc: number; member: string; value: string }>();
  /** Obsolete documents and the current ones that replace them. */
  private readonly replacements = new Map<number, number[]>();
  private readonly usage: Float64Array;
  private readonly cache = new LruCache<string, readonly SearchResult[]>(RESULT_CACHE_SIZE);

  constructor(documents: readonly SearchDocument[], signals: SearchSignals = {}) {
    this.docs = documents;
    this.usage = new Float64Array(documents.length).fill(1);
    const topics = exampleTopics(signals.examples ?? []);
    const count = documents.length;
    this.lengthNorm = new Float64Array(count);
    this.docsets = new Array<string>(count);
    this.types = new Array<string>(count);
    this.interfacesLower = new Array<string>(count);
    this.categorySets = new Array<ReadonlySet<string>>(count);
    this.obsolete = new Uint8Array(count);

    const contentLengths = new Float64Array(count);
    let totalLength = 0;

    documents.forEach((doc, index) => {
      const title = getString(doc.title);
      const summary = getString(doc.summary);
      const interfaceName = getString(doc.interface);
      const categories = asStringList(doc.categories);

      this.docsets[index] = getString(doc.docset);
      this.types[index] = getString(doc.type);
      this.interfacesLower[index] = interfaceName.toLowerCase();
      this.categorySets[index] = new Set(categories);
      this.obsolete[index] = isObsolete(summary) ? 1 : 0;

      const titleTerms = analyze(title);
      const summaryTerms = analyze(summary);
      const weighted = new Map<string, number>();
      const add = (terms: readonly string[], weight: number): void => {
        for (const term of terms) {
          weighted.set(term, (weighted.get(term) ?? 0) + weight);
        }
      };
      add(titleTerms, FIELD_WEIGHTS.title);
      add(analyze(interfaceName), FIELD_WEIGHTS.interface);
      add(summaryTerms, FIELD_WEIGHTS.summary);
      add(analyze(asStringList(doc.parameters).join(" ")), FIELD_WEIGHTS.parameters);
      add(analyze(categories.join(" ")), FIELD_WEIGHTS.categories);
      add(analyze(asStringList(doc.keywords).join(" ")), FIELD_WEIGHTS.keywords);
      add(analyze(getString(doc.details)), FIELD_WEIGHTS.details);
      add(analyze(getString(doc.type)), FIELD_WEIGHTS.type);

      const isInterface = this.types[index] === "interface";
      const usedIn = topics.get(familyKey(isInterface ? title : `${interfaceName}.${title}`));
      if (usedIn) {
        this.usage[index] = 1 + USAGE_WEIGHT * Math.log1p(usedIn.size);
      }
      if (usedIn && !isInterface) {
        // Spread over the member's topics, so ubiquitous members don't match everything strongly.
        const weight = FIELD_WEIGHTS.examples / Math.sqrt(usedIn.size);
        for (const topic of usedIn) {
          add(analyze(topic), weight);
        }
      }

      for (const [term, weight] of weighted) {
        let posting = this.postings.get(term);
        if (!posting) {
          posting = { docs: [], weights: [] };
          this.postings.set(term, posting);
        }
        posting.docs.push(index);
        posting.weights.push(weight);
      }

      const length = titleTerms.length + summaryTerms.length + 1;
      contentLengths[index] = length;
      totalLength += length;

      const raised = this.types[index] === "event" ? eventOf(title) : undefined;
      if (raised) {
        this.sourcesLower.set(index, raised.source.toLowerCase());
        pushIndexed(this.byName, normalizeName(raised.event), index);
        pushIndexed(this.byQualifiedName, normalizeName(raised.source + raised.event), index);
      }
      const nameKey = normalizeName(title);
      if (nameKey) {
        pushIndexed(this.byName, nameKey, index);
        pushIndexed(this.byUnversionedName, nameKey.replace(/\d+$/, ""), index);
        if (interfaceName) {
          pushIndexed(this.byQualifiedName, normalizeName(interfaceName) + nameKey, index);
        }
        // `ISketchManager` / `IBody2` are the pages for the concepts "sketch manager" / "body".
        if (this.types[index] === "interface" && /^I[A-Z]/.test(title)) {
          pushIndexed(this.byConcept, nameKey.slice(1).replace(/\d+$/, ""), index);
          if (this.obsolete[index] === 0) {
            pushIndexed(this.byPhrase, phraseKey(titleTerms), index);
          }
        }
      }
      if (this.types[index] === "enum") {
        for (const [member, value] of Object.entries(signals.enumMembers?.[title] ?? {})) {
          this.byEnumMember.set(member.toLowerCase(), { doc: index, member, value });
        }
      }
    });

    this.linkReplacements();
    this.demoteTwins();

    const averageLength = count > 0 ? totalLength / count : 1;
    for (let index = 0; index < count; index += 1) {
      this.lengthNorm[index] =
        1 - BM25_B + (BM25_B * (contentLengths[index] ?? 1)) / averageLength;
    }

    for (const term of this.postings.keys()) {
      (term.startsWith("#") ? this.identifierVocabulary : this.stemVocabulary).push(term);
    }
    this.stemVocabulary.sort();
    this.identifierVocabulary.sort();
  }

  private demoteTwins(): void {
    for (const [index, doc] of this.docs.entries()) {
      const twin = /^I([A-Z]\w*)$/.exec(getString(doc.title))?.[1];
      if (twin && doc.interface !== doc.title && this.byQualifiedName.has(normalizeName(getString(doc.interface) + twin))) {
        this.usage[index] = (this.usage[index] as number) * TWIN_FACTOR;
      }
    }
  }

  private linkReplacements(): void {
    const byId = new Map(this.docs.map((doc, index) => [getString(doc.id).toLowerCase(), index] as const));
    for (const [index, doc] of this.docs.entries()) {
      if (this.obsolete[index] === 1) {
        const current = currentReplacements(doc, (id) => this.docs[byId.get(id.toLowerCase()) ?? -1]);
        if (current.length > 0) {
          this.replacements.set(index, current.map((id) => byId.get(id.toLowerCase()) as number));
        }
      }
    }
  }

  get size(): number {
    return this.docs.length;
  }

  search(query: string, filters: SearchFilters = {}, limit: number | null = null): SearchResult[] {
    if (limit === 0) {
      return [];
    }

    const categories = Array.from(filters.categories ?? []).sort();
    const key = cacheKey(
      query,
      filters.docset,
      filters.docType,
      filters.interfaceName?.toLowerCase(),
      JSON.stringify(categories),
    );
    const cacheable = limit !== null && limit <= MAX_CACHED_RESULTS;
    const cached = cacheable ? this.cache.get(key) : undefined;
    if (cached) {
      return cached.slice(0, limit ?? undefined);
    }

    const ranked = this.rank(query, filters, categories);
    if (cacheable) {
      this.cache.set(key, ranked.slice(0, MAX_CACHED_RESULTS));
    }
    return limit === null ? ranked : ranked.slice(0, limit);
  }

  private rank(query: string, filters: SearchFilters, categories: string[]): SearchResult[] {
    const queryGroups = queryTermGroups(query);
    if (queryGroups.length === 0) {
      return [];
    }

    const allowed = this.buildFilter(filters, categories);
    const groups = queryGroups.map((group) => this.variantsFor(group));

    const scores = new Float64Array(this.docs.length);
    const matched = new Uint16Array(this.docs.length);
    const touched: number[] = [];
    const best = new Float64Array(this.docs.length);
    const bestTouched: number[] = [];

    for (const variants of groups) {
      for (const { term, weight } of variants) {
        const posting = this.postings.get(term);
        if (!posting) {
          continue;
        }
        const df = posting.docs.length;
        const idf = Math.log(1 + (this.docs.length - df + 0.5) / (df + 0.5));
        for (let i = 0; i < df; i += 1) {
          const doc = posting.docs[i] as number;
          if (allowed && allowed[doc] === 0) {
            continue;
          }
          const tf = posting.weights[i] as number;
          const contribution =
            weight *
            idf *
            ((tf * (BM25_K1 + 1)) / (tf + BM25_K1 * (this.lengthNorm[doc] as number)));
          if (best[doc] === 0) {
            bestTouched.push(doc);
          }
          if (contribution > (best[doc] as number)) {
            best[doc] = contribution;
          }
        }
      }

      for (const doc of bestTouched) {
        if (scores[doc] === 0 && matched[doc] === 0) {
          touched.push(doc);
        }
        scores[doc] = (scores[doc] as number) + (best[doc] as number);
        matched[doc] = (matched[doc] as number) + 1;
        best[doc] = 0;
      }
      bestTouched.length = 0;
    }

    // Reward documents that cover more of the query; demote superseded members.
    const groupCount = groups.length;
    const settingsFactor = SETTINGS_QUERY_RE.test(query) ? 1 : SETTINGS_FACTOR;
    const finalScores = new Map<number, number>();
    for (const doc of touched) {
      const coverage = (matched[doc] as number) / groupCount;
      const currency = this.obsolete[doc] === 1 ? OBSOLETE_FACTOR : 1;
      const isSettings = this.types[doc] === "pattern" && this.docsets[doc] === "swconst";
      const usage = isSettings ? settingsFactor : (this.usage[doc] as number);
      finalScores.set(doc, (scores[doc] as number) * (0.5 + 0.5 * coverage) * currency * usage);
    }

    // "hide a component" spells HideComponent2 just as "hide component" does.
    const words = (query.match(WORD_RE) ?? []).filter((word) => {
      const lower = word.toLowerCase();
      return !STOPWORDS.has(lower) || NAME_STOPWORDS.has(lower);
    });
    if (words.length > 1) {
      for (const doc of this.byUnversionedName.get(words.join("").toLowerCase()) ?? []) {
        const score = finalScores.get(doc);
        if (score !== undefined) {
          finalScores.set(doc, score * SPELLED_NAME_FACTOR);
        }
      }
    }

    // What matches an obsolete member is usually after the one that replaced it.
    for (const doc of touched) {
      for (const current of this.replacements.get(doc) ?? []) {
        if (!allowed || allowed[current] === 1) {
          const inherited = ((finalScores.get(doc) as number) / OBSOLETE_FACTOR) * REPLACEMENT_FACTOR;
          finalScores.set(current, Math.max(finalScores.get(current) ?? 0, inherited));
        }
      }
    }

    this.applyPhrases(queryGroups, finalScores, allowed);
    this.applyExactMatches(query, finalScores, allowed);
    const enumMatches = this.applyEnumMembers(query, finalScores, allowed);

    return Array.from(finalScores.entries())
      .sort((left, right) => right[1] - left[1] || left[0] - right[0])
      .map(([doc, score]) => {
        const matched = enumMatches.get(doc);
        return {
          score: Math.round(score * 100) / 100,
          doc: this.docs[doc] as SearchDocument,
          ...(matched ? { matched_members: matched } : {}),
        };
      });
  }

  /** Lifts the interface a query names in words: "custom property manager" -> ICustomPropertyManager. */
  private applyPhrases(
    groups: readonly QueryTermGroup[],
    scores: Map<number, number>,
    allowed: Uint8Array | null,
  ): void {
    const terms = groups.map(({ term }) => term).filter((term) => !term.startsWith("#"));
    if (terms.some((term) => ACTION_VERBS.has(term))) {
      return;
    }
    const subject = terms.filter((term) => !GENERIC_VERBS.has(term));
    for (let length = Math.min(MAX_PHRASE_WORDS, subject.length); length >= 2; length -= 1) {
      for (let start = 0; start + length <= subject.length; start += 1) {
        const docs = this.byPhrase.get(phraseKey(subject.slice(start, start + length))) ?? [];
        for (const doc of docs) {
          if (!allowed || allowed[doc] === 1) {
            scores.set(doc, (scores.get(doc) ?? 0) + (PHRASE_BONUS * length) / subject.length);
          }
        }
        if (docs.length > 0) {
          return;
        }
      }
    }
  }

  /** Puts the enums that define members named in the query (`swDocPART`) on top. */
  private applyEnumMembers(
    query: string,
    scores: Map<number, number>,
    allowed: Uint8Array | null,
  ): Map<number, NonNullable<SearchResult["matched_members"]>> {
    const matches = new Map<number, NonNullable<SearchResult["matched_members"]>>();
    for (const word of new Set(query.toLowerCase().match(/[a-z0-9_]+/g) ?? [])) {
      const found = this.byEnumMember.get(word);
      if (!found || (allowed && allowed[found.doc] === 0)) {
        continue;
      }
      const entry = { member: found.member, value: found.value || null };
      const existing = matches.get(found.doc);
      if (existing) {
        existing.push(entry);
      } else {
        matches.set(found.doc, [entry]);
      }
    }
    if (matches.size > 0) {
      let top = 0;
      for (const score of scores.values()) {
        top = Math.max(top, score);
      }
      for (const doc of matches.keys()) {
        scores.set(doc, top + EXACT_QUALIFIED_BONUS);
      }
    }
    return matches;
  }

  /** Lifts documents whose name (or `Interface.Member`) is exactly what was asked for. */
  private applyExactMatches(
    query: string,
    scores: Map<number, number>,
    allowed: Uint8Array | null,
  ): void {
    // Whitespace-separated, so names with underscores (`swSelectType_e`) stay whole.
    const words = query.split(/\s+/).filter((word) => normalizeName(word) !== "");
    if (words.length === 0) {
      return;
    }
    let top = 0;
    for (const score of scores.values()) {
      top = Math.max(top, score);
    }

    // Exact matches go above everything else; current members above obsolete ones.
    const boost = (docs: number[] | undefined, bonus: number): void => {
      for (const doc of docs ?? []) {
        if (allowed && allowed[doc] === 0) {
          continue;
        }
        const currency = this.obsolete[doc] === 1 ? OBSOLETE_FACTOR : 1;
        scores.set(doc, Math.max(scores.get(doc) ?? 0, top) + bonus * currency);
      }
    };

    // A lone word is a name lookup (`SelectByID2`, `getfeatures`) or a concept
    // ("sketch" -> ISketch). Multi-word queries are descriptions and rank on
    // their terms instead ("custom properties" should surface
    // ICustomPropertyManager, not every member named CustomProperties).
    if (words.length === 1) {
      const word = words[0] as string;
      const key = normalizeName(word);
      const exact = this.byName.get(key);
      // A name shared by many members ("Name", "Sketch") isn't a meaningful lookup.
      if (exact && exact.length <= MAX_EXACT_NAME_MATCHES) {
        boost(exact, EXACT_NAME_BONUS);
      }
      if ((word.match(PART_RE)?.length ?? 0) <= 1) {
        boost(this.byConcept.get(key), CONCEPT_BONUS);
      }
    }
    if (words.length === 2) {
      const key = normalizeName(words.join(""));
      // "PartDoc FileSaveNotify" leaves out the I; in "sketch name" the words are just words.
      const areNames = words.every((word) => (word.match(PART_RE)?.length ?? 0) > 1);
      boost(this.byQualifiedName.get(areNames && !this.byQualifiedName.has(key) ? `i${key}` : key), EXACT_QUALIFIED_BONUS);
    }
    // Interface-qualified member names such as `IModelDocExtension.SelectByID2`.
    const dotted = query.trim().match(/^([A-Za-z0-9_]+)\s*(?:\.|::)\s*([A-Za-z0-9_]+)$/);
    if (dotted) {
      boost(this.byQualifiedName.get(normalizeName(`${dotted[1]}${dotted[2]}`)), EXACT_QUALIFIED_BONUS);
    }
  }

  private variantsFor({ term, bridges, aliases }: QueryTermGroup): QueryVariant[] {
    const variants: QueryVariant[] = [{ term, weight: 1 }];
    variants.push(...aliases.map((alias) => ({ term: alias, weight: ALIAS_WEIGHT })));
    if (term.startsWith("#")) {
      // `#featureextrusion` also means FeatureExtrusion2, FeatureExtrusion3, ...
      variants.push(...this.versionedForms(term));
    } else {
      for (const synonym of SYNONYMS.get(term) ?? []) {
        variants.push({ term: synonym, weight: SYNONYM_WEIGHT });
      }
      if (term.length >= MIN_PREFIX_LENGTH && !/^\d+$/.test(term)) {
        variants.push(...this.prefixExpansions(term, this.stemVocabulary, PREFIX_WEIGHT));
      }
    }
    // Stopwords next to a word usually belong to an identifier ("save as" ->
    // SaveAs3): look the joined form up, including longer names that extend it.
    for (const bridge of bridges) {
      variants.push({ term: bridge, weight: 1 });
      variants.push(...this.versionedForms(bridge));
      variants.push(...this.prefixExpansions(bridge, this.identifierVocabulary, BRIDGE_WEIGHT));
    }
    return variants;
  }

  /** Numbered versions of an identifier term (`#saveas` -> `#saveas2`, `#saveas3`), at full weight. */
  private versionedForms(identifier: string): QueryVariant[] {
    return this.vocabularyWithPrefix(identifier, this.identifierVocabulary)
      .filter((candidate) => /^\d+$/.test(candidate.slice(identifier.length)))
      .map((term) => ({ term, weight: 1 }));
  }

  private prefixExpansions(
    prefix: string,
    vocabulary: readonly string[],
    weight: number,
  ): QueryVariant[] {
    const expansions = this.vocabularyWithPrefix(prefix, vocabulary).filter(
      (candidate) => candidate.length - prefix.length <= MAX_PREFIX_EXTRA_CHARS,
    );
    // Prefer the most common continuations when a prefix is very broad.
    expansions.sort(
      (left, right) =>
        (this.postings.get(right)?.docs.length ?? 0) - (this.postings.get(left)?.docs.length ?? 0),
    );
    return expansions.slice(0, MAX_PREFIX_EXPANSIONS).map((term) => ({ term, weight }));
  }

  /** Terms in the sorted `vocabulary` that strictly extend `prefix`. */
  private vocabularyWithPrefix(prefix: string, vocabulary: readonly string[]): string[] {
    let low = 0;
    let high = vocabulary.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if ((vocabulary[mid] as string) < prefix) {
        low = mid + 1;
      } else {
        high = mid;
      }
    }

    const matches: string[] = [];
    for (let i = low; i < vocabulary.length; i += 1) {
      const candidate = vocabulary[i] as string;
      if (!candidate.startsWith(prefix)) {
        break;
      }
      if (candidate !== prefix) {
        matches.push(candidate);
      }
    }
    return matches;
  }

  private buildFilter(filters: SearchFilters, categories: string[]): Uint8Array | null {
    const docset = filters.docset || undefined;
    const docType = filters.docType || undefined;
    const interfaceName = filters.interfaceName?.toLowerCase() || undefined;
    if (!docset && !docType && !interfaceName && categories.length === 0) {
      return null;
    }
    const allowed = new Uint8Array(this.docs.length);
    for (let index = 0; index < this.docs.length; index += 1) {
      if (docset && this.docsets[index] !== docset) {
        continue;
      }
      if (docType && this.types[index] !== docType) {
        continue;
      }
      if (interfaceName && this.interfacesLower[index] !== interfaceName && this.sourcesLower.get(index) !== interfaceName) {
        continue;
      }
      const docCategories = this.categorySets[index] as ReadonlySet<string>;
      if (categories.some((category) => !docCategories.has(category))) {
        continue;
      }
      allowed[index] = 1;
    }
    return allowed;
  }
}
