import path from "node:path";

import { buildApiLookup } from "./api";
import type { Catalog } from "./catalog";
import { checkCode, releaseNumber, type ApiLookup } from "./check";
import { LIMITS, NAME_KINDS, TOOL_DEFINITIONS, USAGE_ROLES, type Limit } from "./definitions";
import { Pages } from "./pages";
import { describeExamples, exampleUrl, renderJsonPage } from "./render";
import { CODE_LANGUAGES } from "./source";
import { relativePagePath, type DataStore } from "./store";
import { suggestNames } from "./suggest";
import type { DocFormat, SearchDocument, ToolDefinition, UsageRole } from "./types";
import { asRecord, asStringList, eventOf, getString, isEventHandler, loadJson, oneLine } from "./util";

export type ToolArguments = Record<string, unknown>;
/** A tool's payload. Expected failures are reported as `{ error: string, ... }`. */
export type ToolResult = Record<string, unknown>;

interface ToolFailure {
  error: string;
  message: string;
  [detail: string]: unknown;
}

const MAX_PAGE_CHARS = 40_000;
/** Members listed per example hit; enough to see what it demonstrates. */
const MAX_EXAMPLE_MEMBERS = 8;
const MAX_SUGGESTIONS = 5;
const MAX_ISSUES = 100;
const MAX_UNRESOLVED = 20;

const DOCSET_DESCRIPTIONS: Record<string, string> = {
  sldworksapi: "SOLIDWORKS API reference: interfaces with their methods and properties, events, and release notes.",
  swconst: "SOLIDWORKS API constants: enumerations (sw*_e) with their values, and which ones get and set each system option and document property.",
  swpublished: "Interfaces an add-in implements: ISwAddin, PropertyManager page handlers and the like.",
  swcommands: "Ids of SOLIDWORKS commands (swCommands_e) and mouse gestures, for RunCommand and command events.",
  swdimxpert: "DimXpert (MBD) interfaces, reached through IDimXpertManager.DimXpertPart.",
  swmotionstudy: "Motion study interfaces, reached through IModelDocExtension.GetMotionStudyManager.",
  progguide: "Programming guide: getting started, add-ins, macro features, selections, units and other topics.",
};

/** The text given for an argument; undefined for none or only spaces. */
function text(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

/** A count given as a number or, as some clients do, in quotes. */
function count(value: unknown, fallback: number): number {
  const number = typeof value === "string" ? Number.parseInt(value, 10) : value;
  return typeof number === "number" && Number.isFinite(number) ? Math.max(0, Math.trunc(number)) : fallback;
}

function limitArg(value: unknown, limit: Limit): number {
  return Math.min(count(value, limit.default), limit.maximum);
}

/** One page of `items`, with where the next one starts if there is more. */
function paginate<T>(
  items: readonly T[],
  offset: unknown,
  limit: number,
): { page: T[]; more: { next_offset?: number } } {
  const start = count(offset, 0);
  const end = start + limit;
  return {
    page: items.slice(start, end),
    more: limit > 0 && end < items.length ? { next_offset: end } : {},
  };
}

/** Whether a name or its description contains the text filtered for, if any. */
function matches(filter: unknown): (name: string, description: string) => boolean {
  const wanted = text(filter)?.toLowerCase();
  return (name, description) => !wanted || `${name}\n${description}`.toLowerCase().includes(wanted);
}

export class SolidWorksTools {
  static readonly definitions: readonly ToolDefinition[] = TOOL_DEFINITIONS;

  readonly pages: Pages;
  private readonly handlers: Record<string, (args: ToolArguments) => ToolResult> = {
    solidworks_search_api: (args) => this.searchApi(args),
    solidworks_get_page: (args) => this.getPage(args),
    solidworks_lookup_method: (args) => this.lookupMethod(args),
    solidworks_get_interface_members: (args) => this.getInterfaceMembers(args),
    solidworks_get_enum_values: (args) => this.getEnumValues(args),
    solidworks_find_related: (args) => this.findRelated(args),
    solidworks_find_usages: (args) => this.findUsages(args),
    solidworks_check_code: (args) => this.checkCode(args),
    solidworks_get_examples: (args) => this.getExamples(args),
    solidworks_list_docsets: () => this.listDocsets(),
    solidworks_list_names: (args) => this.listNames(args),
  };
  private apiLookup: ApiLookup | null = null;

  constructor(private readonly store: DataStore) {
    this.pages = new Pages(store);
  }

  /** Runs a tool with arguments that conform to its schema. */
  call(toolName: string, args: ToolArguments): ToolResult {
    const handler = this.handlers[toolName];
    if (!handler) {
      throw new Error(`Unknown tool: ${toolName}`);
    }
    return handler(args);
  }

  private get catalog(): Catalog {
    return this.store.catalog();
  }

  /**
   * The docset asked for, or else the first one that `has` what is looked for, or `fallback` if none does.
   * Several tests go from strict to lenient: the member, or else at least its interface.
   */
  private docsetArg(value: unknown, fallback: string, ...has: Array<(docset: string) => unknown>): string {
    const requested = text(value);
    if (requested) {
      return this.catalog.canonicalDocset(requested);
    }
    const candidates = [fallback, ...this.catalog.docsets()];
    return has.map((test) => candidates.find(test)).find(Boolean) ?? fallback;
  }

  private unknownDocset(docset: string): ToolFailure | null {
    if (this.catalog.hasDocset(docset)) {
      return null;
    }
    const available = this.catalog.docsets();
    return {
      error: "Unknown docset",
      message: `Docset '${docset}' does not exist. Available: ${available.join(", ") || "(none)"}.`,
      available,
    };
  }

  /** Why a search came back empty, when one of its filters matches nothing at all. */
  private emptySearchNote(filters: {
    docset: string | undefined;
    interfaceName: string | undefined;
    categories: string[];
  }): string | undefined {
    const { docset, interfaceName, categories } = filters;
    const unknownDocset = docset ? this.unknownDocset(docset) : null;
    if (unknownDocset) {
      return unknownDocset.message;
    }
    if (interfaceName) {
      const holdsIt = (name: string): boolean => this.catalog.findInterface(name, interfaceName) !== null;
      const elsewhere = this.catalog.docsets().find(holdsIt);
      if (!elsewhere) {
        const names = (docset ? [docset] : this.catalog.docsets()).flatMap((name) => this.catalog.interfaceNames(name));
        const close = suggestNames(interfaceName, names, MAX_SUGGESTIONS);
        const hint = close.length > 0 ? ` Did you mean: ${close.join(", ")}?` : "";
        return `Interface '${interfaceName}' does not exist.${hint}`;
      }
      if (docset && !holdsIt(docset)) {
        return `Interface '${interfaceName}' is in docset '${elsewhere}', not in '${docset}'.`;
      }
    }
    const known = this.store.categories();
    const unknown = categories.filter((category) => !known.includes(category));
    if (unknown.length > 0) {
      return `Unknown categories: ${unknown.join(", ")}. Available: ${known.join(", ")}.`;
    }
    return undefined;
  }

  /** A document as reported to the client, without its (large, noisy) keyword list unless `verbose`. */
  private describe(doc: SearchDocument, format: DocFormat = "markdown", verbose = false): Record<string, unknown> {
    // `details` only serves the search, and get_page turns `page` into a url.
    const { keywords, page: _page, details: _details, ...rest } = doc;
    return {
      ...rest,
      ...(rest.path ? { path: relativePagePath(getString(doc.docset), getString(doc.path), format) } : {}),
      summary: oneLine(doc.summary),
      ...this.pages.status(doc),
      ...(verbose ? { keywords } : {}),
    };
  }

  /** A file's location relative to the data root, so local directory layout stays private. */
  private displayPath(fullPath: string): string {
    return path.relative(this.store.root, fullPath).split(path.sep).join("/");
  }

  private interfaceNotFound(docset: string, interfaceName: string): ToolFailure {
    return {
      error: "Not found",
      message: `Interface '${interfaceName}' not found in docset '${docset}'.`,
      suggestions: suggestNames(interfaceName, this.catalog.interfaceNames(docset), MAX_SUGGESTIONS),
    };
  }

  private memberNotFound(docset: string, interfaceName: string, memberName: string): ToolFailure {
    const found = this.catalog.findInterface(docset, interfaceName);
    if (!found) {
      return this.interfaceNotFound(docset, interfaceName);
    }
    // Events are pages of their own, not members of the interface that raises them.
    const handler = this.catalog.interfaceNames(docset).find((name) => {
      const raised = eventOf(name);
      return raised?.source === found.name && raised.event.toLowerCase() === memberName.toLowerCase();
    });
    if (handler) {
      return {
        error: "Not found",
        message: `'${memberName}' is an event of ${found.name}, not a member. Get its page '${handler}' with solidworks_get_page.`,
        suggestions: [handler],
      };
    }
    const declaredOn = this.catalog.interfacesWithMember(docset, memberName).slice(0, MAX_SUGGESTIONS);
    return {
      error: "Not found",
      message: `Member '${memberName}' not found on ${found.name}.`,
      suggestions: suggestNames(memberName, this.catalog.memberNames(docset, found.name), MAX_SUGGESTIONS),
      ...(declaredOn.length > 0 ? { declared_on: declaredOn } : {}),
    };
  }

  /** The member that `interface`, `member` and `docset` name, with its page in the given format. */
  private memberArg(
    args: ToolArguments,
    format: DocFormat,
  ): { interface: string; member: string; path: string } | ToolFailure {
    const interfaceName = text(args.interface) ?? "";
    const memberName = text(args.member) ?? "";
    const docset = this.docsetArg(
      args.docset,
      "sldworksapi",
      (name) => this.catalog.findMember(name, interfaceName, memberName),
      (name) => this.catalog.findInterface(name, interfaceName),
    );
    const found = this.catalog.findMember(docset, interfaceName, memberName);
    const file = found && this.store.pagePath(docset, found.file, format);
    return file
      ? { interface: found.interface, member: found.member, path: file }
      : (this.unknownDocset(docset) ?? this.memberNotFound(docset, interfaceName, memberName));
  }

  searchApi(args: ToolArguments): ToolResult {
    const query = getString(args.query);
    const requested = text(args.interface);
    const docset = text(args.docset) && this.docsetArg(args.docset, "");
    const interfaceName =
      requested &&
      ((docset ? [docset] : this.catalog.docsets())
        .map((name) => this.catalog.findInterface(name, requested)?.name)
        .find((name) => name !== undefined) ??
        requested);
    const categories = asStringList(args.categories).map((category) => category.trim().toLowerCase());

    const results = this.store.search(query, { docset, docType: text(args.type), interfaceName, categories });
    const { page, more } = paginate(results, args.offset, limitArg(args.limit, LIMITS.search));
    const note = results.length === 0 ? this.emptySearchNote({ docset, interfaceName, categories }) : undefined;
    const format = args.format === "json" ? "json" : "markdown";
    return {
      total: results.length,
      results: page.map((hit) => ({ ...hit, doc: this.describe(hit.doc, format, args.verbose === true) })),
      ...more,
      ...(note ? { note } : {}),
    };
  }

  getPage(args: ToolArguments): ToolResult {
    const id = getString(args.id);
    const page = this.pages.read(id);
    if (!page) {
      return {
        error: "Not found",
        message: `No page with id '${id}'.`,
        suggestions: suggestNames(id, this.store.pageIds(), MAX_SUGGESTIONS),
      };
    }
    const { content, doc } = page;
    const start = count(args.offset, 0);
    const end = start + MAX_PAGE_CHARS;
    return {
      id: doc.id,
      type: doc.type,
      path: this.displayPath(page.path),
      ...this.pages.facts(doc),
      content: content.slice(start, end),
      ...(end < content.length ? { next_offset: end, total_chars: content.length } : {}),
    };
  }

  lookupMethod(args: ToolArguments): ToolResult {
    const format = args.format === "json" ? "json" : "markdown";
    const found = this.memberArg(args, format);
    if ("error" in found) {
      return found;
    }
    const id = `${found.interface}.${found.member}`;
    const page = this.pages.read(id);
    return {
      interface: found.interface,
      member: found.member,
      path: this.displayPath(found.path),
      ...this.pages.facts(page?.doc),
      ...(format === "json"
        ? { data: renderJsonPage(asRecord(loadJson(found.path)), this.pages.release) }
        : { content: page?.content }),
    };
  }

  getInterfaceMembers(args: ToolArguments): ToolResult {
    const interfaceName = text(args.interface) ?? "";
    const docset = this.docsetArg(args.docset, "sldworksapi", (name) => this.catalog.findInterface(name, interfaceName));
    const found = this.catalog.findInterface(docset, interfaceName);
    if (!found) {
      return this.unknownDocset(docset) ?? this.interfaceNotFound(docset, interfaceName);
    }

    const names = this.catalog.memberNames(docset, found.name);
    const isMatch = matches(args.filter);
    const matching = this.pages.memberDetails(found.name, names).filter(({ name, summary }) => isMatch(name, summary));
    const { maximum } = LIMITS.memberDetails;
    const limit = limitArg(args.limit, args.details === true ? LIMITS.memberDetails : { default: maximum, maximum });
    const { page, more } = paginate(matching, args.offset, limit);
    return {
      interface: found.name,
      member_count: names.length,
      total: matching.length,
      members: args.details === true ? page : page.map(({ name }) => name),
      ...more,
    };
  }

  getEnumValues(args: ToolArguments): ToolResult {
    const enumName = text(args.enum) ?? "";
    const docset = this.docsetArg(args.docset, "swconst", (name) => this.catalog.findEnum(name, enumName));
    const found = this.catalog.findEnum(docset, enumName);
    const file = found && this.store.pagePath(docset, found.file, "json");
    if (!file) {
      return (
        this.unknownDocset(docset) ?? {
          error: "Not found",
          message: `Enum '${enumName}' not found in docset '${docset}'.`,
          suggestions: suggestNames(enumName, this.catalog.enumNames(docset), MAX_SUGGESTIONS),
        }
      );
    }

    const page = asRecord(loadJson(file));
    const isMatch = matches(args.filter);
    const matching = (Array.isArray(page.values) ? page.values : [])
      .map(asRecord)
      .map((entry) => ({
        member: getString(entry.member),
        /** Null when the documentation doesn't state the number. */
        value: getString(entry.value) || null,
        description: getString(entry.description),
      }))
      .filter(({ member, description }) => isMatch(member, description));
    const { page: values, more } = paginate(matching, args.offset, limitArg(args.limit, LIMITS.enumValues));
    const undocumented = values.filter(({ value }) => value === null).length;
    return {
      enum: found.name,
      ...(page.description ? { description: page.description } : {}),
      path: relativePagePath(docset, found.file, args.format === "markdown" ? "markdown" : "json"),
      ...this.pages.facts(this.store.page(found.name)?.doc),
      total: matching.length,
      values,
      ...more,
      ...(page.remarks && count(args.offset, 0) === 0 ? { remarks: page.remarks } : {}),
      ...(undocumented > 0
        ? {
            note:
              `The documentation doesn't state the numeric value of ${undocumented} of these members (null). ` +
              "Refer to them by name through the SolidWorks.Interop assembly or type library; don't guess the number.",
          }
        : {}),
    };
  }

  findRelated(args: ToolArguments): ToolResult {
    const found = this.memberArg(args, "json");
    if ("error" in found) {
      return found;
    }
    const related = asStringList(asRecord(loadJson(found.path)).related);
    const { page, more } = paginate(related, args.offset, limitArg(args.limit, LIMITS.related));
    return { interface: found.interface, member: found.member, total: related.length, related: page, ...more };
  }

  findUsages(args: ToolArguments): ToolResult {
    const requested = text(args.name) ?? "";
    const docsets = this.catalog.docsets();
    const name = docsets
      .map((docset) => this.catalog.findInterface(docset, requested)?.name ?? this.catalog.findEnum(docset, requested)?.name)
      .find((found) => found !== undefined);
    if (!name) {
      const names = docsets.flatMap((docset) => [...this.catalog.interfaceNames(docset), ...this.catalog.enumNames(docset)]);
      return {
        error: "Not found",
        message: `No interface or enum is called '${requested}'.`,
        suggestions: suggestNames(requested, names, MAX_SUGGESTIONS),
      };
    }

    const limit = limitArg(args.limit, LIMITS.usages);
    let hidden = 0;
    const listing = (role: UsageRole): ToolResult => {
      const { current, obsolete } = this.pages.usagesOf(name, role);
      const docs = args.include_obsolete === true ? [...current, ...obsolete] : current;
      hidden += current.length + obsolete.length - docs.length;
      const { page, more } = paginate(docs, args.offset, limit);
      return {
        total: docs.length,
        members: page.map((doc) => ({ id: doc.id, summary: oneLine(doc.summary), ...this.pages.status(doc) })),
        ...more,
      };
    };
    const role = USAGE_ROLES.find((known) => known === args.role);
    const roles = role ? { [role]: listing(role) } : { returns: listing("returns"), accepts: listing("accepts") };
    const guides = this.pages.guidesOn(name).map((doc) => getString(doc.id));
    return {
      name,
      ...roles,
      ...(hidden > 0 ? { obsolete_not_listed: hidden } : {}),
      ...(guides.length > 0 ? { guides } : {}),
    };
  }

  checkCode(args: ToolArguments): ToolResult {
    const version = text(args.version);
    if (version && releaseNumber(version) === undefined) {
      return {
        error: "Invalid arguments",
        message: `version '${version}' isn't a SOLIDWORKS release; write it like '2022' or '2022 SP3'`,
      };
    }
    const language = CODE_LANGUAGES.find((known) => known === args.language);
    this.apiLookup ??= buildApiLookup(this.store, this.pages);
    const { issues, unresolved, unrecognized, ...report } = checkCode(getString(args.code), this.apiLookup, { language, version });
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

  getExamples(args: ToolArguments): ToolResult {
    const interfaceName = text(args.interface);
    const memberName = text(args.member);
    const query = text(args.query);
    const limit = limitArg(args.limit, LIMITS.examples);

    if (interfaceName && memberName) {
      const found = this.memberArg(args, "json");
      if ("error" in found) {
        return found;
      }
      const id = `${found.interface}.${found.member}`;
      const json = asRecord(loadJson(found.path));
      const examples = describeExamples(json, this.pages.release);
      const { page, more } = paginate(examples, args.offset, limit);
      return {
        member: id,
        total: examples.length,
        examples: page,
        ...more,
        ...(json.example_notes && count(args.offset, 0) === 0 ? { notes: json.example_notes } : {}),
        ...this.guidesFor(this.pages.guidesOn(id), args, limit),
      };
    }
    if (query) {
      const examples = this.store.searchExamples(query);
      const { page, more } = paginate(examples, args.offset, limit);
      return {
        total: examples.length,
        examples: page.map(({ title, page: file, docset, members }) => ({
          title,
          url: exampleUrl(file, this.pages.release, docset),
          members: members.slice(0, MAX_EXAMPLE_MEMBERS),
        })),
        ...more,
        ...this.guidesFor(this.store.search(query, { docset: "progguide" }).map(({ doc }) => doc), args, limit),
      };
    }
    return {
      error: "Invalid arguments",
      message: "Pass interface and member, or a query to search the examples.",
    };
  }

  /** The guides to go with the first page of examples. */
  private guidesFor(guides: SearchDocument[], args: ToolArguments, limit: number): { guides?: unknown[] } {
    return guides.length > 0 && count(args.offset, 0) === 0
      ? { guides: guides.slice(0, limit).map((doc) => this.describe(doc)) }
      : {};
  }

  /** The names in a docset by kind, in the order they matter for it. */
  private namesByKind(docset: string): Record<(typeof NAME_KINDS)[number], string[]> {
    const interfaces = this.catalog.interfaceNames(docset);
    return {
      interface: interfaces.filter((name) => !isEventHandler(name)),
      event: interfaces.filter(isEventHandler),
      enum: this.catalog.enumNames(docset),
      guide: this.store.pageIds().filter((id) => {
        const doc = this.store.page(id)?.doc;
        return doc?.type === "pattern" && doc.docset === docset;
      }),
    };
  }

  listDocsets(): ToolResult {
    return {
      solidworks_version: this.pages.release,
      docsets: this.catalog.docsets().map((docset) => {
        const { interface: interfaces, event: events, enum: enums, guide: guides } = this.namesByKind(docset);
        return {
          docset,
          interfaces: interfaces.length,
          events: events.length,
          enums: enums.length,
          guides: guides.length,
          ...(DOCSET_DESCRIPTIONS[docset] ? { description: DOCSET_DESCRIPTIONS[docset] } : {}),
        };
      }),
    };
  }

  listNames(args: ToolArguments): ToolResult {
    const requested = NAME_KINDS.find((known) => known === args.kind);
    const home = requested === "enum" ? "swconst" : requested === "guide" ? "progguide" : "sldworksapi";
    const docset = this.docsetArg(args.docset, home);
    const unknown = this.unknownDocset(docset);
    if (unknown) {
      return unknown;
    }

    const names = this.namesByKind(docset);
    const kind = requested ?? NAME_KINDS.find((known) => names[known].length > 0) ?? "interface";
    const isMatch = matches(args.filter);
    const matching = names[kind]
      .filter((name) => isMatch(name, ""))
      .sort((left, right) => left.localeCompare(right, "en", { sensitivity: "base" }));
    const { page, more } = paginate(matching, args.offset, limitArg(args.limit, LIMITS.names));
    return {
      docset,
      kind,
      total: matching.length,
      names:
        args.details === true
          ? page.map((name) => ({ name, summary: oneLine(this.store.page(name)?.doc.summary) }))
          : page,
      ...more,
    };
  }
}
