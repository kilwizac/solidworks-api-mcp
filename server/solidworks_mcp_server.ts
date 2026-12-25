import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

import { Outbox } from "./outbox";
import { DocResources } from "./resources";
import { validateArguments } from "./schema";
import { DataStore, type DataStoreLike } from "./store";
import { SolidWorksTools, type ToolResult } from "./tools";
import type { JsonRpcId, JsonRpcRequest } from "./types";
import { asRecord, parse_limit, resolve_data_root } from "./util";

export { DataStore, parse_limit, resolve_data_root, SolidWorksTools };
export type { DataStoreLike };

/**
 * Versions negotiated by the `initialize` handshake, newest first. The client's
 * requested version is echoed back when we support it.
 */
const HANDSHAKE_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"] as const;
/** Stateless versions, where every request names its version in `params._meta` instead. */
const STATELESS_PROTOCOL_VERSIONS = ["2026-07-28"];
const META_PROTOCOL_VERSION = "io.modelcontextprotocol/protocolVersion";
const META_CLIENT_CAPABILITIES = "io.modelcontextprotocol/clientCapabilities";
const META_SERVER_INFO = "io.modelcontextprotocol/serverInfo";
/** The tools and documentation only change with a new release, so clients may keep them for an hour. */
const CACHE_HINTS = { ttlMs: 3_600_000, cacheScope: "public" } as const;
const SERVER_NAME = "solidworks-mcp";
const SERVER_TITLE = "SolidWorks API Documentation";

const INSTRUCTIONS =
  "Documentation server for the SolidWorks API. Typical flow: solidworks_search_api to find a member by " +
  "keywords, a description or a (partial) API name; solidworks_get_page with a hit's id for its full page " +
  "(or solidworks_lookup_method when you already know the interface and member); " +
  "solidworks_find_related and solidworks_get_examples for related members and example code. " +
  "Use solidworks_find_usages to learn how to get an object (an IFace2, say) or which members take it, and run " +
  "SOLIDWORKS code you wrote through solidworks_check_code before handing it over. " +
  "Use solidworks_get_enum_values for sw*_e constants and solidworks_get_interface_members to see what an " +
  "interface offers. Names are case-insensitive; solidworks_list_docsets and solidworks_list_names show what " +
  "exists. Lists report their total and a next_offset when there is more; pass it as offset. A failed lookup " +
  "returns a tool error with suggestions.";

const JSON_RPC_INVALID_REQUEST = -32600;
const JSON_RPC_METHOD_NOT_FOUND = -32601;
const JSON_RPC_INVALID_PARAMS = -32602;
const JSON_RPC_INTERNAL_ERROR = -32603;
const JSON_RPC_PARSE_ERROR = -32700;
const MCP_UNSUPPORTED_PROTOCOL_VERSION = -32022;
/** Resource not found, for `initialize` clients; stateless versions use invalid params. */
const MCP_RESOURCE_NOT_FOUND = -32002;

/** A failure reported to the client as a JSON-RPC error. */
class RpcError extends Error {
  constructor(
    readonly code: number,
    message: string,
    readonly data?: unknown,
  ) {
    super(message);
  }
}

const TOOL_SCHEMAS = new Map(
  SolidWorksTools.definitions.map((tool) => [tool.name, tool.inputSchema] as const),
);

function readServerVersion(): string {
  try {
    const manifest = asRecord(
      JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8")),
    );
    return typeof manifest.version === "string" ? manifest.version : "0.0.0";
  } catch {
    return "0.0.0";
  }
}

const SERVER_INFO = { name: SERVER_NAME, title: SERVER_TITLE, version: readServerVersion() };

function getErrorMessage(error: unknown): string {
  return error instanceof Error && error.message ? error.message : "Unexpected tool failure";
}

function isRequestId(value: unknown): value is JsonRpcId {
  return value === null || typeof value === "string" || typeof value === "number";
}

export class MCPServer {
  readonly tools: SolidWorksTools;
  private readonly store: DataStoreLike;
  /** Null when the store can't open pages by id. */
  private readonly resources: DocResources | null;
  private readonly outbox: Outbox;
  /** Collects responses while a JSON-RPC batch is being handled. */
  private batchResponses: unknown[] | null = null;

  private instructions(): string {
    const release = this.store.index().solidworks_version;
    return release ? `${INSTRUCTIONS} The pages document SOLIDWORKS ${release}.` : INSTRUCTIONS;
  }

  constructor(store: DataStoreLike, outbox: Outbox = new Outbox()) {
    this.store = store;
    this.tools = new SolidWorksTools(store);
    this.resources = store.resolve_page ? new DocResources(store, this.tools) : null;
    this.outbox = outbox;
  }

  send(payload: unknown): void {
    if (this.batchResponses) {
      this.batchResponses.push(payload);
      return;
    }
    this.outbox.write(`${JSON.stringify(payload)}\n`);
  }

  error(requestId: JsonRpcId | undefined, code: number, message: string, data?: unknown): void {
    if (requestId === undefined) {
      return;
    }
    const error = data === undefined ? { code, message } : { code, message, data };
    this.send({ jsonrpc: "2.0", id: requestId, error });
  }

  result(requestId: JsonRpcId | undefined, result: unknown): void {
    if (requestId === undefined) {
      return;
    }
    this.send({ jsonrpc: "2.0", id: requestId, result });
  }

  handle_initialize(requestId: JsonRpcId | undefined, params: Record<string, unknown>): void {
    const requested = params.protocolVersion;
    const protocolVersion =
      HANDSHAKE_PROTOCOL_VERSIONS.find((version) => version === requested) ??
      HANDSHAKE_PROTOCOL_VERSIONS[0];
    this.result(requestId, {
      protocolVersion,
      capabilities: { tools: { listChanged: false }, ...this.resource_capabilities() },
      serverInfo: SERVER_INFO,
      instructions: this.instructions(),
    });
  }

  private tool_result(payload: unknown, isError: boolean): Record<string, unknown> {
    const content = [{ type: "text", text: JSON.stringify(payload) }];
    return isError ? { content, isError: true } : { content };
  }

  private call_tool(params: Record<string, unknown>): Record<string, unknown> {
    const toolName = typeof params.name === "string" ? params.name : "";
    const schema = TOOL_SCHEMAS.get(toolName);
    if (!schema || !this.tools.has(toolName)) {
      throw new RpcError(JSON_RPC_INVALID_PARAMS, `Unknown tool: ${toolName}`);
    }

    const rawArgs = params.arguments;
    const problems =
      rawArgs !== undefined && rawArgs !== null && (typeof rawArgs !== "object" || Array.isArray(rawArgs))
        ? ["arguments must be an object"]
        : validateArguments(schema, asRecord(rawArgs));
    if (problems.length > 0) {
      return this.tool_result({ error: "Invalid arguments", message: problems.join("; ") }, true);
    }

    let result: ToolResult;
    try {
      result = this.tools.call(toolName, asRecord(rawArgs));
    } catch (error) {
      return this.tool_result({ error: "Internal error", message: getErrorMessage(error) }, true);
    }
    // Tools report expected failures (not found, unknown docset, ...) as `{ error }`.
    return this.tool_result(result, typeof result.error === "string");
  }

  private resource_capabilities(): Record<string, unknown> {
    return this.resources ? { resources: {}, completions: {} } : {};
  }

  /** Answers a resource or completion request, or returns null for any other method. */
  private resource_result(
    method: string,
    params: Record<string, unknown>,
    notFoundCode: number,
  ): Record<string, unknown> | null {
    const { resources } = this;
    if (!resources) {
      return null;
    }
    switch (method) {
      case "resources/list":
        return resources.list();
      case "resources/templates/list":
        return resources.templates();
      case "resources/read": {
        const uri = typeof params.uri === "string" ? params.uri : "";
        const result = resources.read(uri);
        if (!result) {
          throw new RpcError(notFoundCode, "Resource not found", { uri });
        }
        return result;
      }
      case "completion/complete": {
        const result = resources.complete(params);
        if (!result) {
          throw new RpcError(JSON_RPC_INVALID_PARAMS, "Nothing to complete for this reference and argument");
        }
        return result;
      }
      default:
        return null;
    }
  }

  /** Serves one request of a stateless protocol version (2026-07-28 and later). */
  private stateless_result(method: string, params: Record<string, unknown>): Record<string, unknown> {
    const meta = asRecord(params._meta);
    const requested = meta[META_PROTOCOL_VERSION];
    const capabilities = meta[META_CLIENT_CAPABILITIES];
    if (typeof requested !== "string") {
      throw new RpcError(JSON_RPC_INVALID_PARAMS, `Missing _meta["${META_PROTOCOL_VERSION}"]`);
    }
    if (!STATELESS_PROTOCOL_VERSIONS.includes(requested)) {
      throw new RpcError(MCP_UNSUPPORTED_PROTOCOL_VERSION, "Unsupported protocol version", {
        supported: STATELESS_PROTOCOL_VERSIONS,
        requested,
      });
    }
    if (!capabilities || typeof capabilities !== "object" || Array.isArray(capabilities)) {
      throw new RpcError(JSON_RPC_INVALID_PARAMS, `Missing _meta["${META_CLIENT_CAPABILITIES}"]`);
    }

    const complete = (result: Record<string, unknown>): Record<string, unknown> => ({
      resultType: "complete",
      ...result,
      _meta: { [META_SERVER_INFO]: SERVER_INFO },
    });
    switch (method) {
      case "server/discover":
        // There is no `initialized` notification to wait for.
        this.scheduleWarmup();
        return complete({
          supportedVersions: STATELESS_PROTOCOL_VERSIONS,
          capabilities: { tools: {}, ...this.resource_capabilities() },
          instructions: this.instructions(),
          ...CACHE_HINTS,
        });
      case "tools/list":
        this.scheduleWarmup();
        return complete({ tools: SolidWorksTools.definitions, ...CACHE_HINTS });
      case "tools/call":
        return complete(this.call_tool(params));
      default: {
        const result = this.resource_result(method, params, JSON_RPC_INVALID_PARAMS);
        if (!result) {
          throw new RpcError(JSON_RPC_METHOD_NOT_FOUND, "Method not found");
        }
        return complete(method.startsWith("resources/") ? { ...result, ...CACHE_HINTS } : result);
      }
    }
  }

  handle(message: JsonRpcRequest): void {
    const method: unknown = message.method;
    const requestId: unknown = message.id;
    if (requestId !== undefined && !isRequestId(requestId)) {
      this.error(null, JSON_RPC_INVALID_REQUEST, "Invalid Request");
      return;
    }
    // A response from the client: this server never sends requests, so there is nothing to match.
    if (method === undefined && ("result" in message || "error" in message)) {
      return;
    }
    if (typeof method !== "string") {
      this.error(requestId, JSON_RPC_INVALID_REQUEST, "Invalid Request");
      return;
    }
    const params = asRecord(message.params);

    // Notifications never get a reply, even if a non-compliant client attaches an id.
    if (method === "initialized" || method === "notifications/initialized") {
      this.scheduleWarmup();
      return;
    }
    if (method.startsWith("notifications/")) {
      return;
    }

    try {
      this.respond(requestId, method, params);
    } catch (error) {
      if (!(error instanceof RpcError)) {
        throw error;
      }
      this.error(requestId, error.code, error.message, error.data);
    }
  }

  private respond(
    requestId: JsonRpcId | undefined,
    method: string,
    params: Record<string, unknown>,
  ): void {
    const stateless = META_PROTOCOL_VERSION in asRecord(params._meta) || method === "server/discover";
    if (stateless && method !== "initialize") {
      this.result(requestId, this.stateless_result(method, params));
      return;
    }
    switch (method) {
      case "initialize":
        this.handle_initialize(requestId, params);
        return;
      case "ping":
        this.result(requestId, {});
        return;
      case "tools/list":
        this.result(requestId, { tools: SolidWorksTools.definitions });
        return;
      case "tools/call":
        this.result(requestId, this.call_tool(params));
        return;
      default: {
        const result = this.resource_result(method, params, MCP_RESOURCE_NOT_FOUND);
        if (!result) {
          throw new RpcError(JSON_RPC_METHOD_NOT_FOUND, "Method not found");
        }
        this.result(requestId, result);
      }
    }
  }

  handle_raw_line(rawLine: string): void {
    const line = rawLine.trim();
    if (!line) {
      return;
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(line);
    } catch {
      this.error(null, JSON_RPC_PARSE_ERROR, "Parse error");
      return;
    }
    if (Array.isArray(parsed) && parsed.length > 0) {
      this.handle_batch(parsed);
      return;
    }
    this.dispatch(parsed);
  }

  /** JSON-RPC batch (allowed up to protocol 2025-03-26): one array holding every reply. */
  private handle_batch(entries: unknown[]): void {
    const responses: unknown[] = [];
    this.batchResponses = responses;
    try {
      for (const entry of entries) {
        this.dispatch(entry);
      }
    } finally {
      this.batchResponses = null;
    }
    if (responses.length > 0) {
      this.send(responses);
    }
  }

  private dispatch(parsed: unknown): void {
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      this.error(null, JSON_RPC_INVALID_REQUEST, "Invalid Request");
      return;
    }

    const message = parsed as JsonRpcRequest;
    try {
      this.handle(message);
    } catch (error) {
      process.stderr.write(`Unhandled error: ${getErrorMessage(error)}\n`);
      // Notifications (no id) never get a reply, not even an error.
      const replyId = message.id === undefined ? undefined : isRequestId(message.id) ? message.id : null;
      this.error(replyId, JSON_RPC_INTERNAL_ERROR, "Internal error");
    }
  }

  /** Builds the search index right after the handshake so the first query isn't slow. */
  private scheduleWarmup(): void {
    const warmup = this.store.warmup;
    if (typeof warmup !== "function") {
      return;
    }
    setImmediate(() => {
      try {
        warmup.call(this.store);
      } catch (error) {
        process.stderr.write(`Warmup failed: ${getErrorMessage(error)}\n`);
      }
    });
  }
}

const REQUIRED_DATA_FILES = ["_index.json", "_search_index.json"];

export async function main(): Promise<void> {
  const root = resolve_data_root(process.env.SW_API_DATA_ROOT);
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    process.stderr.write(`Data root not found: ${root}\n`);
    process.exit(1);
  }
  const missing = REQUIRED_DATA_FILES.filter((name) => !fs.existsSync(path.join(root, name)));
  if (missing.length > 0) {
    process.stderr.write(`Data root ${root} is missing ${missing.join(" and ")}\n`);
    process.exit(1);
  }

  // A client that goes away mid-write is a normal shutdown, not a crash.
  process.stdout.on("error", (error: NodeJS.ErrnoException) => {
    if (error.code === "EPIPE") {
      process.exit(0);
    }
    throw error;
  });

  const server = new MCPServer(new DataStore(root));
  const input = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  for await (const rawLine of input) {
    server.handle_raw_line(rawLine);
  }
}

const isMainModule = process.argv[1]
  ? path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
  : false;

if (isMainModule) {
  void main();
}
