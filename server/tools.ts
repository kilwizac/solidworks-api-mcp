import path from "node:path";

import { catalogFor, type Catalog } from "./catalog";
import { CODE_LANGUAGES, checkCode, releaseNumber, type ApiLookup, type ApiMember, type ParameterMode } from "./check";
import { currentReplacements, isObsolete } from "./obsolete";
import {
  describeExamples,
  exampleUrl,
  helpUrl,
  releaseOf,
  renderJsonPage,
  renderPage,
  splitSections,
} from "./render";
import type { DataStoreLike } from "./store";
import { suggestNames } from "./suggest";
import type { DocFormat, SearchDocument, SearchResult, ToolDefinition, UsageRole } from "./types";
import {
  asRecord,
  eventOf,
  getString,
  load_json,
  parse_limit,
  read_text,
} from "./util";

export type ToolArguments = Record<string, unknown>;
/** A tool's payload. Expected failures are reported as `{ error: string, ... }`. */
export type ToolResult = Record<string, unknown>;

const DEFAULT_SEARCH_LIMIT = 10;
const DEFAULT_RELATED_LIMIT = 20;
const DEFAULT_EXAMPLES_LIMIT = 10;
const DEFAULT_LIST_LIMIT = 100;
// Caps keep a single response from flooding the client's context.
const MAX_SEARCH_LIMIT = 50;
const MAX_RELATED_LIMIT = 100;
const MAX_EXAMPLES_LIMIT = 50;
const MAX_LIST_LIMIT = 1000;
const DEFAULT_DETAILS_LIMIT = 100;
const DEFAULT_ENUM_LIMIT = 200;
const MAX_ENUM_LIMIT = 1000;
const MAX_PAGE_CHARS = 40_000;
/** Members listed per example hit; enough to see what it demonstrates. */
const MAX_EXAMPLE_MEMBERS = 8;
const MAX_SUGGESTIONS = 5;
const DEFAULT_USAGES_LIMIT = 25;
const MAX_USAGES_LIMIT = 200;
/** Members named on an interface or enum page as its source or users; the rest are a tool call away. */
const MAX_PAGE_USAGES = 8;

const MAX_CODE_CHARS = 200_000;
const MAX_ISSUES = 100;
const MAX_UNRESOLVED = 20;

const USAGE_ROLES = ["returns", "accepts", "mentions"] as const satisfies readonly UsageRole[];

/** The `type` values found in the search index. */
const DOC_TYPES = ["method", "property", "event", "interface", "enum", "pattern"] as const;

/** Categories in the bundled corpus, listed so callers don't have to guess them. */
export const DOC_CATEGORIES = [
  "assemblies", "constants", "core", "dimensions", "documents", "drawings", "features", "file-io",
  "geometry", "parts", "selections", "sketches", "ui",
] as const;

const DOCSET_DESCRIPTIONS: Record<string, string> = {
  sldworksapi: "SOLIDWORKS API reference: interfaces with their methods and properties, events, and release notes.",
  swconst: "SOLIDWORKS API constants: enumerations (sw*_e) with their values, and which ones get and set each system option and document property.",
  swpublished: "Interfaces an add-in implements: ISwAddin, PropertyManager page handlers and the like.",
  swcommands: "Ids of SOLIDWORKS commands (swCommands_e) and mouse gestures, for RunCommand and command events.",
  swdimxpert: "DimXpert (MBD) interfaces, reached through IDimXpertManager.DimXpertPart.",
  swmotionstudy: "Motion study interfaces, reached through IModelDocExtension.GetMotionStudyManager.",
  progguide: "Programming guide: getting started, add-ins, macro features, selections, units and other topics.",
};

const READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

const FORMAT_PROPERTY = {
  type: "string",
  enum: ["markdown", "json"],
  description: "Document format: 'markdown' (readable) or 'json' (structured).",
} as const;

const DOCSET_PROPERTY = {
  type: "string",
  description:
    "Documentation set: 'sldworksapi' (API reference), 'swconst' (enums), 'swpublished' (interfaces add-ins implement), " +
    "'swcommands' (command ids), 'swdimxpert', 'swmotionstudy' or 'progguide' (programming guide). " +
    "See solidworks_list_docsets.",
} as const;

const INTERFACE_PROPERTY = {
  type: "string",
  description: "Interface name, e.g. 'IModelDocExtension'. Case-insensitive.",
} as const;

const MEMBER_PROPERTY = {
  type: "string",
  description: "Method or property name, e.g. 'SelectByID2'. Case-insensitive.",
} as const;

function limitProperty(what: string, defaultValue: number, maximum: number) {
  return {
    type: "integer",
    minimum: 1,
    maximum,
    description: `Maximum number of ${what} (default ${defaultValue}, at most ${maximum}).`,
  } as const;
}

const OFFSET_PROPERTY = {
  type: "integer",
  minimum: 0,
  description: "How many to skip (default 0). Pass the previous response's next_offset to continue.",
} as const;

const TOOL_DEFINITIONS: readonly ToolDefinition[] = [
  {
    name: "solidworks_search_api",
    title: "Search SolidWorks API",
    description:
      "Search the SolidWorks API docs by keywords, a natural-language description, or part of an API name " +
      "('SelectByID2', 'IModelDocExtension.SelectByID2', 'create extrusion feature'). Returns ranked hits " +
      "(id, type, interface, title, summary, path). Start here when you don't know the exact interface or member, " +
      "then pass a hit's id to solidworks_get_page for the full page. Enum members ('swDocPART') find their enum. " +
      "'total' counts every match; pass next_offset as offset for more.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Keywords, a description, or an API name." },
        docset: DOCSET_PROPERTY,
        type: {
          type: "string",
          enum: DOC_TYPES,
          description: "Restrict to one kind of page ('event' = event handler signature, 'pattern' = programming guide).",
        },
        interface: { ...INTERFACE_PROPERTY, description: "Restrict to members of this interface." },
        categories: {
          type: "array",
          items: { type: "string" },
          description: `Only docs tagged with all of these categories: ${DOC_CATEGORIES.join(", ")}.`,
        },
        limit: limitProperty("hits", DEFAULT_SEARCH_LIMIT, MAX_SEARCH_LIMIT),
        offset: OFFSET_PROPERTY,
        format: FORMAT_PROPERTY,
        verbose: {
          type: "boolean",
          description: "Include each hit's full keyword list (larger output).",
        },
      },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: { title: "Search SolidWorks API", ...READ_ONLY },
  },
  {
    name: "solidworks_get_page",
    title: "Get documentation page",
    description:
      "Get any documentation page by the 'id' of a search hit: a member, an interface (with a description of every " +
      "member), an event handler, an enum, or a programming guide such as 'Selection Lists' or 'Release Notes 2026'. " +
      "Long pages come in parts; pass next_offset to continue.",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "string",
          description: "Page id from a search hit, e.g. 'ISketchManager' or 'Persistent Reference IDs'. Case-insensitive.",
        },
        offset: {
          type: "integer",
          minimum: 0,
          description: "Character to start from (default 0). Use the previous response's next_offset.",
        },
      },
      required: ["id"],
      additionalProperties: false,
    },
    annotations: { title: "Get documentation page", ...READ_ONLY },
  },
  {
    name: "solidworks_lookup_method",
    title: "Look up API member",
    description:
      "Get the full documentation page (signature, parameters, return value, remarks, examples) for one " +
      "interface member, e.g. interface 'IModelDocExtension', member 'SelectByID2'. If the member isn't found, " +
      "the error lists close matches and the interfaces that do declare it.",
    inputSchema: {
      type: "object",
      properties: {
        interface: INTERFACE_PROPERTY,
        member: MEMBER_PROPERTY,
        docset: DOCSET_PROPERTY,
        format: FORMAT_PROPERTY,
      },
      required: ["interface", "member"],
      additionalProperties: false,
    },
    annotations: { title: "Look up API member", ...READ_ONLY },
  },
  {
    name: "solidworks_get_interface_members",
    title: "List interface members",
    description:
      "List every member (method, property) of an interface. Names only by default; with details, each " +
      "member's kind and one-line description. Use filter to narrow large interfaces ('IModelDoc2' has 762 members).",
    inputSchema: {
      type: "object",
      properties: {
        interface: INTERFACE_PROPERTY,
        filter: {
          type: "string",
          description: "Only members whose name or description contains this text (case-insensitive).",
        },
        details: {
          type: "boolean",
          description: "Return name, type, summary and whether the member is obsolete, instead of names.",
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: MAX_LIST_LIMIT,
          description: `Maximum number of members (default ${DEFAULT_DETAILS_LIMIT} with details, otherwise all).`,
        },
        offset: OFFSET_PROPERTY,
        docset: DOCSET_PROPERTY,
        format: FORMAT_PROPERTY,
      },
      required: ["interface"],
      additionalProperties: false,
    },
    annotations: { title: "List interface members", ...READ_ONLY },
  },
  {
    name: "solidworks_get_enum_values",
    title: "Get enum values",
    description:
      "Get the members, numeric values and descriptions of a SolidWorks enum, e.g. 'swSelectType_e'. A null value " +
      "means the documentation doesn't state the number: use the member by name. Use filter on large enums.",
    inputSchema: {
      type: "object",
      properties: {
        enum: { type: "string", description: "Enum name, e.g. 'swSelectType_e'. Case-insensitive." },
        filter: {
          type: "string",
          description: "Only members whose name or description contains this text (case-insensitive).",
        },
        limit: limitProperty("members", DEFAULT_ENUM_LIMIT, MAX_ENUM_LIMIT),
        offset: OFFSET_PROPERTY,
        docset: DOCSET_PROPERTY,
        format: FORMAT_PROPERTY,
      },
      required: ["enum"],
      additionalProperties: false,
    },
    annotations: { title: "Get enum values", ...READ_ONLY },
  },
  {
    name: "solidworks_find_related",
    title: "Find related members",
    description: "Members related to an interface member (the 'See also' links of its documentation page).",
    inputSchema: {
      type: "object",
      properties: {
        interface: INTERFACE_PROPERTY,
        member: MEMBER_PROPERTY,
        docset: DOCSET_PROPERTY,
        limit: limitProperty("related members", DEFAULT_RELATED_LIMIT, MAX_RELATED_LIMIT),
        offset: OFFSET_PROPERTY,
      },
      required: ["interface", "member"],
      additionalProperties: false,
    },
    annotations: { title: "Find related members", ...READ_ONLY },
  },
  {
    name: "solidworks_find_usages",
    title: "Find how to get or use an object",
    description:
      "Find the members that work with an interface or enum: which ones return an 'IFace2' (how to get one), which " +
      "take it as a parameter, and which only refer to it. Signatures often say no more than System.Object; this " +
      "looks through that. guides lists the programming guides that cover it. Members used most in the published examples come first; obsolete ones are left out " +
      "unless include_obsolete is set.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Interface or enum name, e.g. 'IFace2' or 'swSelectType_e'." },
        role: {
          type: "string",
          enum: USAGE_ROLES,
          description:
            "'returns' (members that give you one), 'accepts' (members that take one) or 'mentions' (other " +
            "members whose description refers to it). Defaults to returns and accepts.",
        },
        include_obsolete: { type: "boolean", description: "Also list obsolete members (default false)." },
        limit: limitProperty("members of each role", DEFAULT_USAGES_LIMIT, MAX_USAGES_LIMIT),
        offset: OFFSET_PROPERTY,
      },
      required: ["name"],
      additionalProperties: false,
    },
    annotations: { title: "Find how to get or use an object", ...READ_ONLY },
  },
  {
    name: "solidworks_check_code",
    title: "Check code against the API docs",
    description:
      "Check SOLIDWORKS API code (VBA, VB.NET, C#, C++ or Python) against the documentation before handing it over. " +
      "Reports members and constants that don't exist, obsolete calls with what to use instead, wrong argument " +
      "counts and, given a version, members that release doesn't have yet, each with its line. It reads the code without compiling or running it: 'unresolved' lists objects whose " +
      "type it couldn't tell, so declare or cast them ('Dim swFeat As SldWorks.Feature', '(IFeature)x') to have their " +
      "calls checked too.",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string", description: "The code: a whole macro or module, or part of one." },
        language: { type: "string", enum: CODE_LANGUAGES, description: "Detected from the code by default." },
        version: {
          type: "string",
          description: "Oldest SOLIDWORKS release the code must run on, e.g. '2022' or '2022 SP3'.",
        },
      },
      required: ["code"],
      additionalProperties: false,
    },
    annotations: { title: "Check code against the API docs", ...READ_ONLY },
  },
  {
    name: "solidworks_get_examples",
    title: "Find example code",
    description:
      "Find published examples. With interface + member: the examples that use that member, and the guides that refer " +
      "to it. With query: examples and programming guides matching the keywords ('save as pdf'). Examples are listed by " +
      "title with the url of their page on help.solidworks.com, where the code is; read guides with solidworks_get_page.",
    inputSchema: {
      type: "object",
      properties: {
        interface: INTERFACE_PROPERTY,
        member: MEMBER_PROPERTY,
        query: {
          type: "string",
          description: "Keywords to search the examples and programming guides (the guides come with the first page only).",
        },
        limit: limitProperty("examples of each kind", DEFAULT_EXAMPLES_LIMIT, MAX_EXAMPLES_LIMIT),
        offset: { ...OFFSET_PROPERTY, description: `Examples to skip. ${OFFSET_PROPERTY.description}` },
        docset: {
          ...DOCSET_PROPERTY,
          description: "Defaults to 'sldworksapi' for interface + member, 'progguide' for query.",
        },
        verbose: {
          type: "boolean",
          description: "Include each search hit's full keyword list (larger output).",
        },
      },
      additionalProperties: false,
    },
    annotations: { title: "Find example code", ...READ_ONLY },
  },
  {
    name: "solidworks_list_docsets",
    title: "List documentation sets",
    description:
      "List the available docsets (valid values for the 'docset' argument) with how many interfaces and enums each holds.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { title: "List documentation sets", ...READ_ONLY },
  },
  {
    name: "solidworks_list_names",
    title: "List interface, enum or guide names",
    description:
      "List interface names (sldworksapi), enum names (swconst) or guide titles (progguide), optionally filtered by a substring. " +
      "Use it to discover valid names for the other tools.",
    inputSchema: {
      type: "object",
      properties: {
        docset: DOCSET_PROPERTY,
        kind: {
          type: "string",
          enum: ["interface", "enum", "guide"],
          description: "What to list. Defaults to whatever the docset contains. The guides are in 'progguide', 'swconst' and 'sldworksapi'.",
        },
        filter: { type: "string", description: "Only names containing this text (case-insensitive)." },
        details: { type: "boolean", description: "Return each name with its one-line description." },
        limit: limitProperty("names", DEFAULT_LIST_LIMIT, MAX_LIST_LIMIT),
        offset: OFFSET_PROPERTY,
      },
      additionalProperties: false,
    },
    annotations: { title: "List interface, enum or guide names", ...READ_ONLY },
  },
];

const TOOL_METHODS = {
  solidworks_search_api: "search_api",
  solidworks_get_page: "get_page",
  solidworks_lookup_method: "lookup_method",
  solidworks_get_interface_members: "get_interface_members",
  solidworks_get_enum_values: "get_enum_values",
  solidworks_find_related: "find_related",
  solidworks_find_usages: "find_usages",
  solidworks_check_code: "check_code",
  solidworks_get_examples: "get_examples",
  solidworks_list_docsets: "list_docsets",
  solidworks_list_names: "list_names",
} as const;

function str(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

function asDocFormat(value: unknown, fallback: DocFormat): DocFormat {
  return value === "json" || value === "markdown" ? value : fallback;
}

function strings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((entry): entry is string => typeof entry === "string")
    : [];
}

/** A user-supplied limit, defaulted and capped (negatives clamp to 0). */
function limitArg(value: unknown, defaultValue: number, maximum: number): number {
  return Math.min(parse_limit(value, defaultValue) ?? defaultValue, maximum);
}

/** One page of `items`, with where the next one starts if there is more. */
function paginate<T>(
  items: readonly T[],
  offset: unknown,
  limit: number,
): { page: T[]; more: { next_offset?: number } } {
  const start = parse_limit(offset, 0) ?? 0;
  const end = start + limit;
  return {
    page: items.slice(start, end),
    more: limit > 0 && end < items.length ? { next_offset: end } : {},
  };
}

function oneLine(text: unknown): string {
  return getString(text).replace(/\s+/g, " ").trim();
}

function isMarkdownTableSeparator(cols: string[]): boolean {
  return cols.every((col) => /^:?-{3,}:?$/.test(col));
}

interface MemberDetails {
  name: string;
  type: string;
  summary: string;
  obsolete?: true;
  superseded_by?: string[];
}

interface EnumValue {
  member: string;
  /** Null when the documentation doesn't state the number. */
  value: string | null;
  description: string;
}

function enumValuesFromJson(page: unknown): EnumValue[] {
  const { values } = asRecord(page);
  return (Array.isArray(values) ? values : []).map(asRecord).map((entry) => ({
    member: getString(entry.member),
    value: getString(entry.value) || null,
    description: getString(entry.description),
  }));
}

function enumValuesFromMarkdown(content: string): EnumValue[] {
  const values: EnumValue[] = [];
  let inTable = false;
  for (const line of content.split(/\r?\n/)) {
    if (line.trim().startsWith("| Member")) {
      inTable = true;
      continue;
    }
    if (!inTable) {
      continue;
    }
    if (!line.trim().startsWith("|")) {
      break;
    }
    const cols = line
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((value) => value.trim());
    if (cols.length >= 3 && !isMarkdownTableSeparator(cols)) {
      values.push({
        member: (cols[0] ?? "").replace(/^`+|`+$/g, ""),
        value: cols[1] || null,
        description: cols[2] ?? "",
      });
    }
  }
  return values;
}

/** Event handler pages (`DPartDocEvents_...EventHandler`), listed after the interfaces proper. */
const EVENT_HANDLER_RE = /^D\w+Events_/;

export class SolidWorksTools {
  static readonly definitions: readonly ToolDefinition[] = TOOL_DEFINITIONS;
  static readonly methods = TOOL_METHODS;

  private readonly handlers = new Map<string, (args: ToolArguments) => ToolResult>();

  constructor(private readonly store: DataStoreLike) {
    for (const [toolName, method] of Object.entries(TOOL_METHODS)) {
      this.handlers.set(toolName, (args) => this[method](args));
    }
  }

  has(toolName: string): boolean {
    return this.handlers.has(toolName);
  }

  call(toolName: string, args: ToolArguments): ToolResult {
    const handler = this.handlers.get(toolName);
    if (!handler) {
      throw new Error(`Unknown tool: ${toolName}`);
    }
    return handler(args);
  }

  private catalog(format: DocFormat): Catalog {
    return catalogFor(format === "json" ? this.store.json_index() : this.store.index());
  }

  private get release(): string {
    return releaseOf(this.store.index());
  }

  /**
   * The docset asked for, or else the first one that `has` what is looked for, or `fallback` if none does.
   * Several tests go from strict to lenient: the member, or else at least its interface.
   */
  private docsetArg(
    value: unknown,
    fallback: string,
    catalog: Catalog,
    ...has: Array<(docset: string) => unknown>
  ): string {
    const requested = str(value);
    if (requested) {
      return catalog.canonicalDocset(requested);
    }
    const candidates = [fallback, ...catalog.docsets()];
    return has.map((test) => candidates.find(test)).find(Boolean) ?? catalog.canonicalDocset(fallback);
  }

  /** The docset of a member, or of its interface if there is no such member. */
  private memberDocset(args: ToolArguments, catalog: Catalog): string {
    const interfaceName = str(args.interface);
    return this.docsetArg(
      args.docset,
      "sldworksapi",
      catalog,
      (docset) => catalog.findMember(docset, interfaceName, str(args.member)),
      (docset) => catalog.findInterface(docset, interfaceName),
    );
  }

  private unknownDocset(docset: string, catalog: Catalog): ToolResult | null {
    if (catalog.hasDocset(docset)) {
      return null;
    }
    const available = catalog.docsets();
    return {
      error: "Unknown docset",
      message: `Docset '${docset}' does not exist. Available: ${available.join(", ") || "(none)"}.`,
      available,
    };
  }

  /** Why a search came back empty, when one of its filters matches nothing at all. */
  private emptySearchNote(
    catalog: Catalog,
    filters: { docset?: string | undefined; interface?: string | undefined; categories?: string[] },
  ): string | undefined {
    const unknownDocset = filters.docset ? this.unknownDocset(filters.docset, catalog) : null;
    if (unknownDocset) {
      return String(unknownDocset.message);
    }
    if (filters.interface) {
      const docsets = filters.docset ? [filters.docset] : catalog.docsets();
      if (!docsets.some((docset) => catalog.findInterface(docset, filters.interface))) {
        const elsewhere = catalog.docsets().find((docset) => catalog.findInterface(docset, filters.interface));
        if (elsewhere) {
          return `Interface '${filters.interface}' is in docset '${elsewhere}', not in '${filters.docset ?? ""}'.`;
        }
        const names = docsets.flatMap((docset) => catalog.interfaceNames(docset));
        const close = suggestNames(filters.interface, names, MAX_SUGGESTIONS);
        const hint = close.length > 0 ? ` Did you mean: ${close.join(", ")}?` : "";
        return `Interface '${filters.interface}' does not exist.${hint}`;
      }
    }
    const known = this.store.categories?.() ?? [];
    const unknown = (filters.categories ?? []).filter((category) => !known.includes(category));
    if (known.length > 0 && unknown.length > 0) {
      return `Unknown categories: ${unknown.join(", ")}. Available: ${known.join(", ")}.`;
    }
    return undefined;
  }

  /** Marks an obsolete page as such, with the current ones to use instead. */
  private status(doc: SearchDocument | undefined): { obsolete?: true; superseded_by?: string[] } {
    if (!doc || !isObsolete(getString(doc.summary))) {
      return {};
    }
    const replacements = currentReplacements(doc, (id) => this.store.resolve_page?.(id)?.doc);
    return { obsolete: true, ...(replacements.length > 0 ? { superseded_by: replacements } : {}) };
  }

  /** What to say about a page next to its content: whether it is obsolete, and where it is published. */
  private pageFacts(doc: SearchDocument | undefined): Record<string, unknown> {
    const url = doc && helpUrl(doc, this.release);
    return { ...this.status(doc), ...(url ? { url } : {}) };
  }

  /** A document as reported to the client, without its (large, noisy) keyword list unless `verbose`. */
  private slimDoc(doc: SearchDocument, verbose: boolean): Record<string, unknown> {
    // `details` only serves the search, and get_page turns `page` into a url.
    const { keywords, page: _page, details: _details, ...rest } = doc;
    // Markdown pages are indexed relative to their docset; report them relative to the data root.
    if (typeof rest.path === "string" && !rest.path.startsWith("json/")) {
      rest.path = `${getString(rest.docset)}/${rest.path}`;
    }
    if (typeof rest.summary === "string") {
      rest.summary = oneLine(rest.summary);
    }
    return { ...rest, ...this.status(doc), ...(verbose ? { keywords } : {}) };
  }

  private slimResults(results: SearchResult[], verbose: boolean): Array<Record<string, unknown>> {
    return results.map((hit) => ({ ...hit, doc: this.slimDoc(hit.doc, verbose) }));
  }

  /** A doc file's location relative to the data root, so local directory layout stays private. */
  private displayPath(fullPath: string): string {
    return path.relative(this.store.root, fullPath).split(path.sep).join("/");
  }

  private memberNotFound(
    catalog: Catalog,
    docset: string,
    interfaceName: string | undefined,
    memberName: string | undefined,
  ): ToolResult {
    const found = catalog.findInterface(docset, interfaceName);
    if (!found) {
      return {
        error: "Not found",
        message: `Interface '${interfaceName ?? ""}' not found in docset '${docset}'.`,
        suggestions: suggestNames(interfaceName, catalog.interfaceNames(docset), MAX_SUGGESTIONS),
      };
    }
    // Events are pages of their own, not members of the interface that raises them.
    const handler = catalog.interfaceNames(docset).find((name) => {
      const raised = eventOf(name);
      return (
        raised?.source.toLowerCase() === found.name.toLowerCase() &&
        raised.event.toLowerCase() === memberName?.trim().toLowerCase()
      );
    });
    if (handler) {
      return {
        error: "Not found",
        message: `'${memberName ?? ""}' is an event of ${found.name}, not a member. Get its page '${handler}' with solidworks_get_page.`,
        suggestions: [handler],
      };
    }
    const declaredOn = memberName
      ? catalog.interfacesWithMember(docset, memberName).slice(0, MAX_SUGGESTIONS)
      : [];
    return {
      error: "Not found",
      message: `Member '${memberName ?? ""}' not found on ${found.name}.`,
      suggestions: suggestNames(memberName, catalog.memberNames(docset, found.name), MAX_SUGGESTIONS),
      ...(declaredOn.length > 0 ? { declared_on: declaredOn } : {}),
    };
  }

  search_api(args: ToolArguments): ToolResult {
    const query = str(args.query);
    if (!query) {
      return { error: "Invalid arguments", message: "query must not be blank" };
    }
    const format = asDocFormat(args.format, "markdown");
    const catalog = this.catalog(format);
    const docset = str(args.docset) && this.docsetArg(args.docset, "", catalog);
    const requested = str(args.interface);
    const interfaceName =
      requested &&
      ((docset ? [docset] : catalog.docsets())
        .map((name) => catalog.findInterface(name, requested)?.name)
        .find((name) => name !== undefined) ??
        requested);
    const categories = strings(args.categories).map((category) => category.trim().toLowerCase());

    const results = this.store.search_api_scored(query, {
      docset,
      fmt: format,
      doc_type: str(args.type),
      interface: interfaceName,
      categories: new Set(categories),
    });
    const limit = limitArg(args.limit, DEFAULT_SEARCH_LIMIT, MAX_SEARCH_LIMIT);
    const { page, more } = paginate(results, args.offset, limit);
    const note =
      results.length === 0
        ? this.emptySearchNote(catalog, { docset, interface: interfaceName, categories })
        : undefined;
    return {
      total: results.length,
      results: this.slimResults(page, args.verbose === true),
      ...more,
      ...(note ? { note } : {}),
    };
  }

  /** A page's markdown as shown to readers, with every member listed on interface pages. */
  page(id: string): { doc: SearchDocument; path: string; content: string } | null {
    const found = this.store.resolve_page?.(id);
    if (!found) {
      return null;
    }
    const raw = read_text(found.path);
    if (found.doc.type === "interface") {
      return { ...found, content: this.withMembers(found.doc, raw) };
    }
    const usedBy =
      found.doc.type === "enum" ? this.usageSection("Used by", getString(found.doc.title), ["accepts", "returns"]) : "";
    const content = `${renderPage(raw).trimEnd()}${usedBy}${this.guideSection(getString(found.doc.id))}\n`;
    return { ...found, content };
  }

  /** Guides that refer to a page's subject, as documents. */
  private guidesOn(id: string): SearchDocument[] {
    const guides = this.store.guides?.() ?? {};
    return (Object.hasOwn(guides, id) ? (guides[id] ?? []) : [])
      .map((title) => this.store.resolve_page?.(title)?.doc)
      .filter((doc): doc is SearchDocument => doc !== undefined);
  }

  private guideSection(id: string): string {
    const lines = this.guidesOn(id).map((doc) => `- ${getString(doc.id)}`);
    return lines.length > 0 ? `\n\n## Guides\n\n${lines.join("\n")}` : "";
  }

  /** Members with a role towards an interface or enum, split into current and obsolete ones. */
  private usagesOf(name: string, role: UsageRole): { current: SearchDocument[]; obsolete: SearchDocument[] } {
    const index = this.store.usages?.() ?? {};
    const ids = Object.hasOwn(index, name) ? (index[name]?.[role] ?? []) : [];
    const docs = ids
      .map((id) => this.store.resolve_page?.(id)?.doc)
      .filter((doc): doc is SearchDocument => doc !== undefined);
    const outdated = (doc: SearchDocument): boolean => isObsolete(getString(doc.summary));
    return { current: docs.filter((doc) => !outdated(doc)), obsolete: docs.filter(outdated) };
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

  private memberDetails(docset: string, interfaceName: string): MemberDetails[] {
    const names = this.catalog("markdown").memberNames(docset, interfaceName).sort();
    return names.map((name) => {
      const doc = this.store.resolve_page?.(`${interfaceName}.${name}`)?.doc;
      const summary = oneLine(doc?.summary);
      return {
        name,
        type: getString(doc?.type),
        summary,
        ...this.status(doc),
      };
    });
  }

  /** An interface's page with what the corpus keeps elsewhere: how to get one, and every member. */
  private withMembers(doc: SearchDocument, content: string): string {
    const title = getString(doc.title);
    const members = this.memberDetails(getString(doc.docset), title);
    const { intro, sections } = splitSections(renderPage(content));
    const current = members.filter((member) => !member.obsolete);
    const listing = (heading: string, lines: string[]): string =>
      lines.length > 0 ? `\n\n## ${heading} (${lines.length})\n\n${lines.join("\n")}` : "";
    const described = (wanted: (member: MemberDetails) => boolean): string[] =>
      current.filter(wanted).map(({ name, summary }) => `- \`${name}\`: ${summary}`);
    const kept = (...headings: string[]): string =>
      headings.map((heading) => (sections.get(heading) ? `\n\n## ${heading}\n\n${sections.get(heading) ?? ""}` : "")).join("");
    return (
      intro +
      kept("Remarks", "Availability") +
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

  get_page(args: ToolArguments): ToolResult {
    const id = str(args.id);
    if (!id) {
      return { error: "Invalid arguments", message: "id must not be blank" };
    }
    const page = this.page(id);
    if (!page) {
      return {
        error: "Not found",
        message: `No page with id '${id}'.`,
        suggestions: suggestNames(id, this.store.page_ids?.() ?? [], MAX_SUGGESTIONS),
      };
    }
    const { content } = page;
    const offset = parse_limit(args.offset, 0) ?? 0;
    const end = offset + MAX_PAGE_CHARS;
    return {
      id: page.doc.id,
      type: page.doc.type,
      path: this.displayPath(page.path),
      ...this.pageFacts(page.doc),
      content: content.slice(offset, end),
      ...(end < content.length ? { next_offset: end, total_chars: content.length } : {}),
    };
  }

  lookup_method(args: ToolArguments): ToolResult {
    const interfaceName = str(args.interface);
    const memberName = str(args.member);
    const format = asDocFormat(args.format, "markdown");
    const catalog = this.catalog(format);
    const docset = this.memberDocset(args, catalog);

    const unknown = this.unknownDocset(docset, catalog);
    if (unknown) {
      return unknown;
    }
    const resolvedPath = this.store.resolve_member_path(interfaceName, memberName, docset, format);
    if (!resolvedPath) {
      return this.memberNotFound(catalog, docset, interfaceName, memberName);
    }

    const canonical = catalog.findMember(docset, interfaceName, memberName);
    const names = {
      interface: canonical?.interface ?? interfaceName,
      member: canonical?.member ?? memberName,
    };
    const page = this.store.resolve_page?.(`${names.interface ?? ""}.${names.member ?? ""}`);
    const header = { ...names, path: this.displayPath(resolvedPath), ...this.pageFacts(page?.doc) };
    return format === "json"
      ? { ...header, data: renderJsonPage(asRecord(load_json(resolvedPath)), this.release) }
      : {
          ...header,
          content: `${renderPage(read_text(resolvedPath)).trimEnd()}${this.guideSection(getString(page?.doc.id))}\n`,
        };
  }

  get_interface_members(args: ToolArguments): ToolResult {
    const catalog = this.catalog(asDocFormat(args.format, "markdown"));
    const interfaceName = str(args.interface);
    const docset = this.docsetArg(args.docset, "sldworksapi", catalog, (name) => catalog.findInterface(name, interfaceName));

    const unknown = this.unknownDocset(docset, catalog);
    if (unknown) {
      return unknown;
    }
    const found = catalog.findInterface(docset, interfaceName);
    if (!found) {
      return this.memberNotFound(catalog, docset, interfaceName, undefined);
    }

    const names = Object.keys(asRecord(found.entry.members)).sort();
    const memberCount =
      typeof found.entry.member_count === "number" ? found.entry.member_count : names.length;
    const filter = str(args.filter)?.trim().toLowerCase();
    const details = args.details === true;
    const header = { interface: found.name, member_count: memberCount };
    if (!filter && !details) {
      const { page, more } = paginate(names, args.offset, limitArg(args.limit, names.length, MAX_LIST_LIMIT));
      return { ...header, members: page, ...more };
    }

    const matching = this.memberDetails(docset, found.name).filter(
      ({ name, summary }) => !filter || `${name}\n${summary}`.toLowerCase().includes(filter),
    );
    const { page, more } = paginate(
      matching,
      args.offset,
      limitArg(args.limit, details ? DEFAULT_DETAILS_LIMIT : matching.length, MAX_LIST_LIMIT),
    );
    return {
      ...header,
      total: matching.length,
      members: details ? page : page.map(({ name }) => name),
      ...more,
    };
  }

  get_enum_values(args: ToolArguments): ToolResult {
    const enumName = str(args.enum);
    const format = asDocFormat(args.format, "json");
    const catalog = this.catalog(format);
    const docset = this.docsetArg(args.docset, "swconst", catalog, (name) => catalog.findEnum(name, enumName));

    const unknown = this.unknownDocset(docset, catalog);
    if (unknown) {
      return unknown;
    }
    const resolvedPath = this.store.resolve_enum_path(enumName, docset, format);
    if (!resolvedPath) {
      return {
        error: "Not found",
        message: `Enum '${enumName ?? ""}' not found in docset '${docset}'.`,
        suggestions: suggestNames(enumName, catalog.enumNames(docset), MAX_SUGGESTIONS),
      };
    }
    const name = catalog.findEnum(docset, enumName)?.name ?? enumName;
    const docPath = this.displayPath(resolvedPath);

    const all =
      format === "json"
        ? enumValuesFromJson(load_json(resolvedPath))
        : enumValuesFromMarkdown(read_text(resolvedPath));
    const filter = str(args.filter)?.trim().toLowerCase();
    const matching = filter
      ? all.filter(({ member, description }) => `${member}\n${description}`.toLowerCase().includes(filter))
      : all;
    const { page: values, more } = paginate(
      matching,
      args.offset,
      limitArg(args.limit, DEFAULT_ENUM_LIMIT, MAX_ENUM_LIMIT),
    );
    const undocumented = values.filter(({ value }) => value === null).length;
    return {
      enum: name,
      total: matching.length,
      values,
      truncated: more.next_offset !== undefined,
      ...more,
      path: docPath,
      ...(undocumented > 0
        ? {
            note:
              `The documentation doesn't state the numeric value of ${undocumented} of these members (null). ` +
              "Refer to them by name through the SolidWorks interop assembly or type library; don't guess the number.",
          }
        : {}),
    };
  }

  find_related(args: ToolArguments): ToolResult {
    const interfaceName = str(args.interface);
    const memberName = str(args.member);
    const limit = limitArg(args.limit, DEFAULT_RELATED_LIMIT, MAX_RELATED_LIMIT);
    const catalog = this.catalog("json");
    const docset = this.memberDocset(args, catalog);

    const unknown = this.unknownDocset(docset, catalog);
    if (unknown) {
      return unknown;
    }
    const resolvedPath = this.store.resolve_member_path(interfaceName, memberName, docset, "json");
    if (!resolvedPath) {
      return this.memberNotFound(catalog, docset, interfaceName, memberName);
    }

    const canonical = catalog.findMember(docset, interfaceName, memberName);
    const data = asRecord(load_json(resolvedPath));
    const related: unknown[] = Array.isArray(data.related) ? data.related : [];
    const { page, more } = paginate(related, args.offset, limit);
    return {
      interface: canonical?.interface ?? interfaceName,
      member: canonical?.member ?? memberName,
      total: related.length,
      related: page,
      ...more,
    };
  }

  find_usages(args: ToolArguments): ToolResult {
    const requested = str(args.name);
    const catalog = this.catalog("markdown");
    const name = catalog
      .docsets()
      .map((docset) => catalog.findInterface(docset, requested)?.name ?? catalog.findEnum(docset, requested)?.name)
      .find((found) => found !== undefined);
    if (!name) {
      const names = catalog
        .docsets()
        .flatMap((docset) => [...catalog.interfaceNames(docset), ...catalog.enumNames(docset)]);
      return {
        error: "Not found",
        message: `No interface or enum is called '${requested ?? ""}'.`,
        suggestions: suggestNames(requested, names, MAX_SUGGESTIONS),
      };
    }

    const role = USAGE_ROLES.find((known) => known === args.role);
    const limit = limitArg(args.limit, DEFAULT_USAGES_LIMIT, MAX_USAGES_LIMIT);
    let hidden = 0;
    const listing = (wanted: UsageRole): ToolResult => {
      const { current, obsolete } = this.usagesOf(name, wanted);
      const docs = args.include_obsolete === true ? [...current, ...obsolete] : current;
      hidden += current.length + obsolete.length - docs.length;
      const { page, more } = paginate(docs, args.offset, limit);
      return {
        total: docs.length,
        members: page.map((doc) => ({ id: doc.id, summary: oneLine(doc.summary), ...this.status(doc) })),
        ...more,
      };
    };
    const found = Object.fromEntries(
      (role ? [role] : (["returns", "accepts"] as const)).map((wanted) => [wanted, listing(wanted)] as const),
    );
    const guides = this.guidesOn(name).map((doc) => getString(doc.id));
    return {
      name,
      ...found,
      ...(hidden > 0 ? { obsolete_not_listed: hidden } : {}),
      ...(guides.length > 0 ? { guides } : {}),
    };
  }

  private _api: ApiLookup | null = null;

  /** The documentation as the code checker sees it. */
  private api(): ApiLookup {
    if (this._api) {
      return this._api;
    }
    const catalog = this.catalog("json");
    const docsets = catalog.docsets();
    const page = (id: string): SearchDocument | undefined => this.store.resolve_page?.(id)?.doc;
    const locate = (name: string): { docset: string; name: string } | undefined => {
      const docset = docsets.find((candidate) => catalog.findInterface(candidate, name));
      return docset === undefined ? undefined : { docset, name: catalog.findInterface(docset, name)?.name ?? name };
    };
    const interfaceName = (name: string): string | undefined => locate(name)?.name;
    const interfaceNames = docsets
      .flatMap((docset) => catalog.interfaceNames(docset))
      .filter((name) => !EVENT_HANDLER_RE.test(name));
    const memberNames = (name: string): string[] => {
      const found = locate(name);
      return found ? catalog.memberNames(found.docset, found.name) : [];
    };
    const described = new Map<string, string[]>();
    for (const [name, { returns = [] }] of Object.entries(this.store.usages?.() ?? {})) {
      if (interfaceName(name) === name) {
        returns.forEach((id) => described.set(id, [...(described.get(id) ?? []), name]));
      }
    }
    const members = new Map<string, ApiMember | undefined>();
    const readMember = (owner: string, name: string): ApiMember | undefined => {
      const docset = locate(owner)?.docset ?? "sldworksapi";
      const found = catalog.findMember(docset, owner, name);
      const file = found && this.store.resolve_member_path(found.interface, found.member, docset, "json");
      if (!found || !file) {
        return undefined;
      }
      const id = `${found.interface}.${found.member}`;
      const { frontmatter, parameters, signature } = asRecord(load_json(file));
      const { type, returns, since_version: since } = asRecord(frontmatter);
      const possible = described.get(id) ?? [];
      const { obsolete = false, superseded_by: supersededBy = [] } = this.status(page(id));
      return {
        id,
        name: found.member,
        isProperty: type === "property",
        parameters: (Array.isArray(parameters) ? parameters : []).map((parameter): ParameterMode => {
          const mode = new RegExp(`\\b(ref|out) \\S+ ${getString(asRecord(parameter).name)}\\s*[,)\\]]`).exec(getString(signature))?.[1];
          return mode === "ref" || mode === "out" ? mode : "in";
        }),
        obsolete,
        supersededBy,
        since: typeof since === "string" && since !== "unknown" ? since : undefined,
        returns: /^(?:System\.|void\b)/.test(getString(returns)) ? undefined : interfaceName(getString(returns)),
        describedReturns: possible.length === 1 ? possible[0] : undefined,
      };
    };
    const constants = new Map<string, Array<{ enum: string; member: string }>>();
    for (const [name, values] of Object.entries(this.store.enum_members?.() ?? {})) {
      for (const member of Object.keys(values)) {
        const key = member.toLowerCase();
        constants.set(key, [...(constants.get(key) ?? []), { enum: name, member }]);
      }
    }
    const eventHandlers = docsets.flatMap((docset) => catalog.interfaceNames(docset)).filter((name) => EVENT_HANDLER_RE.test(name));
    const events = new Map<string, string[]>();
    for (const handler of eventHandlers) {
      const { source = "", event = "" } = eventOf(handler) ?? {};
      events.set(event.toLowerCase(), [...(events.get(event.toLowerCase()) ?? []), source]);
    }
    const constantNames = Array.from(constants.values(), ([first]) => first?.member ?? "");
    const enumNames = docsets.flatMap((docset) => catalog.enumNames(docset));
    const outdated = (owner: string): boolean => isObsolete(getString(page(owner)?.summary));
    this._api = {
      interface: interfaceName,
      interfaceStatus: (name) => {
        const { obsolete = false, superseded_by: supersededBy = [] } = this.status(page(name));
        return { obsolete, supersededBy };
      },
      member: (owner, name) => {
        const key = `${owner}.${name}`.toLowerCase();
        if (!members.has(key)) {
          members.set(key, readMember(owner, name));
        }
        return members.get(key);
      },
      memberNames,
      interfaceNames: () => interfaceNames,
      declaredOn: (name) =>
        docsets
          .flatMap((docset) => catalog.interfacesWithMember(docset, name))
          .filter((owner) => !EVENT_HANDLER_RE.test(owner))
          .sort(
            (left, right) =>
              Number(outdated(left)) - Number(outdated(right)) || memberNames(right).length - memberNames(left).length,
          ),
      eventSources: (name) => events.get(name.toLowerCase()) ?? [],
      eventHandlers: () => eventHandlers,
      enumeration: (name) => docsets.map((docset) => catalog.findEnum(docset, name)?.name).find(Boolean),
      enumNames: () => enumNames,
      enumMembers: (name) => Object.keys(this.store.enum_members?.()[name] ?? {}),
      constant: (name) => constants.get(name.toLowerCase()) ?? [],
      constantNames: () => constantNames,
    };
    return this._api;
  }

  check_code(args: ToolArguments): ToolResult {
    const code = str(args.code);
    if (!code) {
      return { error: "Invalid arguments", message: "code must not be blank" };
    }
    if (code.length > MAX_CODE_CHARS) {
      return {
        error: "Invalid arguments",
        message: `code is longer than ${MAX_CODE_CHARS} characters; check it one module at a time`,
      };
    }
    const language = CODE_LANGUAGES.find((known) => known === args.language);
    const version = str(args.version);
    if (version && releaseNumber(version) === undefined) {
      return {
        error: "Invalid arguments",
        message: `version '${version}' isn't a SOLIDWORKS release; write it like '2022' or '2022 SP3'`,
      };
    }
    const { issues, unresolved, unrecognized, ...report } = checkCode(code, this.api(), { language, version });
    return {
      ...report,
      total: issues.length,
      issues: issues.slice(0, MAX_ISSUES),
      ...(unresolved.length > 0 ? { unresolved: unresolved.slice(0, MAX_UNRESOLVED) } : {}),
      ...(unresolved.length > MAX_UNRESOLVED ? { total_unresolved: unresolved.length } : {}),
      ...(unrecognized.length > 0 ? { unrecognized: unrecognized.slice(0, MAX_UNRESOLVED) } : {}),
      note:
        "Checked against the documentation only, not compiled or run. A clean result doesn't show that the code works.",
    };
  }

  get_examples(args: ToolArguments): ToolResult {
    const interfaceName = str(args.interface);
    const memberName = str(args.member);
    const query = str(args.query);
    const limit = limitArg(args.limit, DEFAULT_EXAMPLES_LIMIT, MAX_EXAMPLES_LIMIT);
    const verbose = args.verbose === true;

    if (interfaceName && memberName) {
      const catalog = this.catalog("json");
      const memberDocset = this.memberDocset(args, catalog);
      const unknown = this.unknownDocset(memberDocset, catalog);
      if (unknown) {
        return unknown;
      }
      const resolvedPath = this.store.resolve_member_path(
        interfaceName,
        memberName,
        memberDocset,
        "json",
      );
      if (!resolvedPath) {
        return this.memberNotFound(catalog, memberDocset, interfaceName, memberName);
      }

      const canonical = catalog.findMember(memberDocset, interfaceName, memberName);
      const names = {
        interface: canonical?.interface ?? interfaceName,
        member: canonical?.member ?? memberName,
      };
      const data = asRecord(load_json(resolvedPath));
      const examples = describeExamples(Array.isArray(data.examples) ? data.examples : [], this.release);
      const guides = this.guidesOn(`${names.interface}.${names.member}`).map((doc) => this.slimDoc(doc, verbose));

      const { page, more } = paginate(examples, args.offset, limit);
      return {
        member: `${names.interface}.${names.member}`,
        total: examples.length,
        examples: page,
        ...more,
        guides: guides.slice(0, limit),
      };
    }

    if (query) {
      const catalog = this.catalog("markdown");
      const exampleDocset = this.docsetArg(args.docset, "progguide", catalog);
      const isFirstPage = (parse_limit(args.offset, 0) ?? 0) === 0;
      const results = this.store.search_api_scored(query, { docset: exampleDocset, limit });
      const note =
        results.length === 0 ? this.emptySearchNote(catalog, { docset: exampleDocset }) : undefined;
      const examples = note ? [] : (this.store.search_examples?.(query) ?? []);
      const { page, more } = paginate(examples, args.offset, limit);
      return {
        total: examples.length,
        ...more,
        examples: page.map(({ title, page, members }) => ({
          title,
          url: exampleUrl(page, this.release),
          members: members.slice(0, MAX_EXAMPLE_MEMBERS),
        })),
        ...(isFirstPage ? { results: this.slimResults(results, verbose) } : {}),
        ...(note ? { note } : {}),
      };
    }

    if (interfaceName || memberName) {
      return {
        error: "Missing argument",
        message: interfaceName
          ? `Pass member together with interface '${interfaceName}', or a query.`
          : `Pass interface together with member '${memberName ?? ""}', or a query.`,
      };
    }
    return {
      error: "No query or member provided",
      message: "Pass interface and member, or a query to search the programming-guide examples.",
    };
  }

  list_docsets(_args: ToolArguments): ToolResult {
    const catalog = this.catalog("markdown");
    return {
      solidworks_version: this.release,
      docsets: catalog.docsets().map((name) => ({
        docset: name,
        interfaces: catalog.interfaceNames(name).length,
        enums: catalog.enumNames(name).length,
        ...(DOCSET_DESCRIPTIONS[name] ? { description: DOCSET_DESCRIPTIONS[name] } : {}),
      })),
    };
  }

  private guideNames(docset: string): string[] {
    return (this.store.page_ids?.() ?? []).filter((id) => {
      const doc = this.store.resolve_page?.(id)?.doc;
      return doc?.type === "pattern" && doc.docset === docset;
    });
  }

  list_names(args: ToolArguments): ToolResult {
    const catalog = this.catalog("markdown");
    const docset = this.docsetArg(args.docset, args.kind === "enum" ? "swconst" : "sldworksapi", catalog);
    const unknown = this.unknownDocset(docset, catalog);
    if (unknown) {
      return unknown;
    }

    const names = {
      interface: catalog.interfaceNames(docset),
      enum: catalog.enumNames(docset),
      guide: this.guideNames(docset),
    };
    const kinds = ["interface", "enum", "guide"] as const;
    const kind =
      kinds.find((known) => known === args.kind) ?? kinds.find((known) => names[known].length > 0) ?? "interface";
    const filter = str(args.filter)?.toLowerCase();
    const limit = limitArg(args.limit, DEFAULT_LIST_LIMIT, MAX_LIST_LIMIT);

    const matching = names[kind]
      .filter((name) => !filter || name.toLowerCase().includes(filter))
      .sort(
        (left, right) =>
          Number(EVENT_HANDLER_RE.test(left)) - Number(EVENT_HANDLER_RE.test(right)) ||
          left.localeCompare(right, "en", { sensitivity: "base" }),
      );
    const { page, more } = paginate(matching, args.offset, limit);
    return {
      docset,
      kind,
      total: matching.length,
      names:
        args.details === true
          ? page.map((name) => ({ name, summary: oneLine(this.store.resolve_page?.(name)?.doc.summary) }))
          : page,
      truncated: more.next_offset !== undefined,
      ...more,
    };
  }
}
