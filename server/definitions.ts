import { CODE_LANGUAGES } from "./source";
import type { ToolDefinition, UsageRole } from "./types";

/** What clients are told about the tools: names, descriptions, arguments and limits. */

/** Entries per response. The maximum keeps a single one from flooding the client's context. */
export interface Limit {
  default: number;
  maximum: number;
}

export const LIMITS = {
  search: { default: 10, maximum: 50 },
  memberDetails: { default: 100, maximum: 1000 },
  enumValues: { default: 200, maximum: 1000 },
  related: { default: 20, maximum: 100 },
  usages: { default: 25, maximum: 200 },
  examples: { default: 10, maximum: 50 },
  names: { default: 100, maximum: 1000 },
} as const satisfies Record<string, Limit>;

const MAX_CODE_CHARS = 200_000;

export const USAGE_ROLES = ["returns", "accepts", "mentions"] as const satisfies readonly UsageRole[];

export const NAME_KINDS = ["interface", "event", "enum", "guide"] as const;

/** The `type` values found in the search index. */
const DOC_TYPES = ["method", "property", "event", "interface", "enum", "pattern"] as const;

/** Categories in the bundled corpus, listed so callers don't have to guess them. */
export const DOC_CATEGORIES = [
  "assemblies", "constants", "core", "dimensions", "documents", "drawings", "features", "file-io",
  "geometry", "parts", "selections", "sketches", "ui",
] as const;

const READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

const FORMATS = ["markdown", "json"] as const;

/** For tools that only name a page's file: both copies say the same. */
const PATH_FORMAT_PROPERTY = {
  type: "string",
  enum: FORMATS,
  description: "Which copy of a page 'path' points to. The other fields are the same for both.",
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
  minLength: 1,
  description: "Interface name, e.g. 'IModelDocExtension'. Case-insensitive.",
} as const;

const MEMBER_PROPERTY = {
  type: "string",
  minLength: 1,
  description: "Method or property name, e.g. 'SelectByID2'. Case-insensitive.",
} as const;

function limitProperty(what: string, limit: Limit) {
  return {
    type: "integer",
    minimum: 1,
    maximum: limit.maximum,
    description: `Maximum number of ${what} (default ${limit.default}, at most ${limit.maximum}).`,
  } as const;
}

const OFFSET_PROPERTY = {
  type: "integer",
  minimum: 0,
  description: "How many to skip (default 0). Pass the previous response's next_offset to continue.",
} as const;

const TOOLS: ReadonlyArray<Omit<ToolDefinition, "annotations">> = [
  {
    name: "solidworks_search_api",
    title: "Search SOLIDWORKS API",
    description:
      "Search the SOLIDWORKS API docs by keywords, a natural-language description, or part of an API name " +
      "('SelectByID2', 'IModelDocExtension.SelectByID2', 'create extrusion feature'). Returns ranked hits " +
      "(id, type, interface, title, summary, path). Start here when you don't know the exact interface or member, " +
      "then pass a hit's id to solidworks_get_page for the full page. Enum members ('swDocPART') find their enum. " +
      "'total' counts every match; pass next_offset as offset for more.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", minLength: 1, description: "Keywords, a description, or an API name." },
        docset: DOCSET_PROPERTY,
        type: {
          type: "string",
          enum: DOC_TYPES,
          description: "Restrict to one kind of page ('event' = event handler signature, 'pattern' = programming guide).",
        },
        interface: { ...INTERFACE_PROPERTY, description: "Restrict to the members and events of this interface." },
        categories: {
          type: "array",
          items: { type: "string" },
          description: `Only docs tagged with all of these categories: ${DOC_CATEGORIES.join(", ")}.`,
        },
        limit: limitProperty("hits", LIMITS.search),
        offset: OFFSET_PROPERTY,
        format: PATH_FORMAT_PROPERTY,
        verbose: {
          type: "boolean",
          description: "Include each hit's full keyword list (larger output).",
        },
      },
      required: ["query"],
      additionalProperties: false,
    },
  },
  {
    name: "solidworks_get_page",
    title: "Get documentation page",
    description:
      "Get any documentation page by the 'id' of a search hit: a member, an interface (with a description of every " +
      "current member, and what replaces the obsolete ones), an event handler, an enum, or a programming guide such as " +
      "'Selection Lists' or 'Release Notes 2026'. " +
      "Long pages come in parts; pass next_offset to continue.",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "string",
          minLength: 1,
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
        format: {
          type: "string",
          enum: FORMATS,
          description: "'markdown' returns the page as text in 'content' (default), 'json' as fields in 'data'.",
        },
      },
      required: ["interface", "member"],
      additionalProperties: false,
    },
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
          maximum: LIMITS.memberDetails.maximum,
          description:
            `Maximum number of members (default ${LIMITS.memberDetails.default} with details, otherwise all; ` +
            `at most ${LIMITS.memberDetails.maximum}).`,
        },
        offset: OFFSET_PROPERTY,
        docset: DOCSET_PROPERTY,
      },
      required: ["interface"],
      additionalProperties: false,
    },
  },
  {
    name: "solidworks_get_enum_values",
    title: "Get enum values",
    description:
      "Get the members, numeric values and descriptions of a SOLIDWORKS enum, e.g. 'swSelectType_e', and what its page " +
      "remarks on them. A null value means the documentation doesn't state the number: use the member by name. Use " +
      "filter on large enums.",
    inputSchema: {
      type: "object",
      properties: {
        enum: { type: "string", minLength: 1, description: "Enum name, e.g. 'swSelectType_e'. Case-insensitive." },
        filter: {
          type: "string",
          description: "Only members whose name or description contains this text (case-insensitive).",
        },
        limit: limitProperty("members", LIMITS.enumValues),
        offset: OFFSET_PROPERTY,
        docset: DOCSET_PROPERTY,
        format: PATH_FORMAT_PROPERTY,
      },
      required: ["enum"],
      additionalProperties: false,
    },
  },
  {
    name: "solidworks_find_related",
    title: "Find related pages",
    description:
      "List what the documentation page of an interface member names under 'See Also': members, interfaces, enums or " +
      "guides, as ids for solidworks_get_page.",
    inputSchema: {
      type: "object",
      properties: {
        interface: INTERFACE_PROPERTY,
        member: MEMBER_PROPERTY,
        docset: DOCSET_PROPERTY,
        limit: limitProperty("related pages", LIMITS.related),
        offset: OFFSET_PROPERTY,
      },
      required: ["interface", "member"],
      additionalProperties: false,
    },
  },
  {
    name: "solidworks_find_usages",
    title: "Find how to get or use an object",
    description:
      "Find the members that work with an interface or enum: which ones return an 'IFace2' (how to get one), which " +
      "take it as a parameter, and which only refer to it. Signatures often say no more than System.Object; this " +
      "looks through that. 'guides' lists the programming guides that cover it. Members used most in the published " +
      "examples come first; obsolete ones are left out unless include_obsolete is set.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", minLength: 1, description: "Interface or enum name, e.g. 'IFace2' or 'swSelectType_e'." },
        role: {
          type: "string",
          enum: USAGE_ROLES,
          description:
            "'returns' (members that give you one), 'accepts' (members that take one) or 'mentions' (other " +
            "members whose description refers to it). Defaults to returns and accepts.",
        },
        include_obsolete: { type: "boolean", description: "Also list obsolete members (default false)." },
        limit: limitProperty("members of each role", LIMITS.usages),
        offset: OFFSET_PROPERTY,
      },
      required: ["name"],
      additionalProperties: false,
    },
  },
  {
    name: "solidworks_check_code",
    title: "Check code against the API docs",
    description:
      "Check SOLIDWORKS API code (VBA, VB.NET, C#, C++ or Python) against the documentation before handing it over. " +
      "Reports members and constants that don't exist, obsolete calls with what to use instead, wrong argument " +
      "counts and, given a version, members that release doesn't have yet, each with its line. It reads the code " +
      "without compiling or running it: 'unresolved' lists objects whose type it couldn't tell, so declare or cast them " +
      "('Dim swFeat As SldWorks.Feature', '(IFeature)x') to have their calls checked too; 'unrecognized' lists names " +
      "that look like constants but are neither documented nor defined in the code.",
    inputSchema: {
      type: "object",
      properties: {
        code: {
          type: "string",
          minLength: 1,
          maxLength: MAX_CODE_CHARS,
          description:
            "The code: a whole macro or module, or part of one. Check more than " +
            `${MAX_CODE_CHARS.toLocaleString("en")} characters one module at a time.`,
        },
        language: { type: "string", enum: CODE_LANGUAGES, description: "Detected from the code by default." },
        version: {
          type: "string",
          description: "Oldest SOLIDWORKS release the code must run on, e.g. '2022' or '2022 SP3'.",
        },
      },
      required: ["code"],
      additionalProperties: false,
    },
  },
  {
    name: "solidworks_get_examples",
    title: "Find example code",
    description:
      "Find published examples. With interface + member: the examples that use that member, and the guides that refer " +
      "to it. With query: the examples whose title matches the keywords ('save as pdf'), and programming guides on them. " +
      "Pass one or the other. Examples are listed by title with the url of their page on help.solidworks.com, where the " +
      "code is; read guides with solidworks_get_page.",
    inputSchema: {
      type: "object",
      properties: {
        interface: INTERFACE_PROPERTY,
        member: MEMBER_PROPERTY,
        query: {
          type: "string",
          description: "Keywords to search for. Used when interface and member aren't both given.",
        },
        limit: limitProperty("examples, and of guides", LIMITS.examples),
        offset: {
          ...OFFSET_PROPERTY,
          description: `${OFFSET_PROPERTY.description} The guides come with the first page only.`,
        },
        docset: { ...DOCSET_PROPERTY, description: "The docset of interface + member, if not 'sldworksapi'." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "solidworks_list_docsets",
    title: "List documentation sets",
    description:
      "List the available docsets (valid values for the 'docset' argument) with how many interfaces, events, enums and " +
      "guides each holds.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "solidworks_list_names",
    title: "List interface, event, enum or guide names",
    description:
      "List the names of interfaces, event handlers, enums or guides, optionally only those containing a text. " +
      "Use it to discover valid names for the other tools.",
    inputSchema: {
      type: "object",
      properties: {
        docset: DOCSET_PROPERTY,
        kind: {
          type: "string",
          enum: NAME_KINDS,
          description:
            "What to list. Defaults to what the docset mainly holds. The guides are in 'progguide' (default), 'swconst' " +
            "(system options and document properties) and 'sldworksapi' (release notes).",
        },
        filter: { type: "string", description: "Only names containing this text (case-insensitive)." },
        details: { type: "boolean", description: "Return each name with its one-line description." },
        limit: limitProperty("names", LIMITS.names),
        offset: OFFSET_PROPERTY,
      },
      additionalProperties: false,
    },
  },
];

export const TOOL_DEFINITIONS: readonly ToolDefinition[] = TOOLS.map((tool) => ({
  ...tool,
  // Clients of older protocol versions look for the title here.
  annotations: { title: tool.title, ...READ_ONLY },
}));
