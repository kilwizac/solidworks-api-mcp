export type DocFormat = "markdown" | "json";

export interface SearchDocument {
  title?: string;
  summary?: string;
  keywords?: string[] | null;
  categories?: string[] | null;
  interface?: string | null;
  type?: string | null;
  docset?: string | null;
  href?: string | null;
  /** More text to find the page by, such as what its parameters are for. Not shown in results. */
  details?: string;
  [key: string]: unknown;
}

export interface SearchIndex {
  documents?: SearchDocument[];
}

export interface InterfaceIndexEntry {
  file?: string;
  members?: Record<string, string>;
  member_count?: number;
}

export interface DocsetIndex {
  interfaces?: Record<string, InterfaceIndexEntry>;
  enums?: Record<string, string>;
}

export interface RootIndex {
  /** The release the pages document, such as "2026". */
  solidworks_version?: string;
  /** When the corpus was converted. */
  generated?: string;
  docsets?: Record<string, DocsetIndex>;
}

export interface SearchResult {
  score: number;
  doc: SearchDocument;
  /** Enum members named in the query, for a hit found through them. */
  matched_members?: Array<{ member: string; value: string | null }>;
}

/** Enum name -> member name -> numeric value ("" when the documentation omits it). */
export type EnumMemberIndex = Record<string, Record<string, string>>;

/** A published example: its page on help.solidworks.com and the `Interface.Member`s it uses. */
export interface ExampleEntry {
  title: string;
  page: string;
  members: string[];
}

/** How a member relates to an interface or enum: it returns it, takes it as a parameter, or refers to it. */
export type UsageRole = "returns" | "accepts" | "mentions";

/** Interface or enum name -> the ids of the members using it, by role, most used in examples first. */
export type UsageIndex = Record<string, Partial<Record<UsageRole, string[]>>>;

/** `Interface.Member`, interface or enum -> the titles of the guides that refer to it. */
export type GuideIndex = Record<string, string[]>;

export interface ToolAnnotations {
  title?: string;
  readOnlyHint?: boolean;
  destructiveHint?: boolean;
  idempotentHint?: boolean;
  openWorldHint?: boolean;
}

export interface ToolInputSchema {
  type: "object";
  properties: Record<string, unknown>;
  required?: string[];
  additionalProperties: false;
}

export interface ToolDefinition {
  name: string;
  title: string;
  description: string;
  inputSchema: ToolInputSchema;
  annotations: ToolAnnotations;
}

export type JsonRpcId = number | string | null;

export interface JsonRpcRequest {
  jsonrpc?: "2.0";
  id?: JsonRpcId;
  method?: string;
  params?: Record<string, unknown> | null;
}
