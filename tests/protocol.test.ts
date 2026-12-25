import fs from "node:fs";

import { afterEach, describe, expect, it, vi } from "vitest";

import { TOOL_DEFINITIONS } from "../server/definitions";
import { makeStore, Session } from "./helpers";

const manifest = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version: string };

const store = makeStore([
  { id: "IFoo", summary: "Represents a foo." },
  { id: "IFoo.Bar", summary: "Does the bar thing.", categories: ["core"] },
]);
const session = new Session(store);

afterEach(() => {
  vi.restoreAllMocks();
});

describe("initialize", () => {
  it("echoes a supported protocol version and describes the server", () => {
    for (const protocolVersion of ["2024-11-05", "2025-03-26", "2025-06-18", "2025-11-25"]) {
      const { result } = session.request("initialize", { protocolVersion });
      expect(result.protocolVersion).toBe(protocolVersion);
      expect(result.capabilities).toEqual({ tools: {}, resources: {}, completions: {} });
      expect(result.serverInfo).toMatchObject({ name: "solidworks-mcp", version: manifest.version });
      expect(result.instructions).toContain("solidworks_search_api");
      expect(result.instructions).toMatch(/SOLIDWORKS 2025\.$/);
    }
  });

  it("answers with its newest version when the client's is unknown or missing", () => {
    // 2026-07-28 has no handshake, so it can't be the outcome of one.
    for (const params of [{ protocolVersion: "1999-01-01" }, { protocolVersion: "2026-07-28" }, {}, undefined]) {
      expect(session.request("initialize", params).result.protocolVersion).toBe("2025-11-25");
    }
  });
});

describe("tools/list", () => {
  it("describes every tool completely", () => {
    const { tools } = session.request("tools/list").result as { tools: Array<Record<string, any>> };
    expect(tools).toHaveLength(11);
    expect(new Set(tools.map(({ name }) => name)).size).toBe(tools.length);
    for (const { name, title, description, annotations, inputSchema: schema } of tools) {
      expect(name).toMatch(/^solidworks_[a-z_]+$/);
      expect(title).toBeTruthy();
      expect(description.length).toBeGreaterThan(20);
      expect(annotations).toMatchObject({ readOnlyHint: true, openWorldHint: false });
      expect(schema).toMatchObject({ type: "object", additionalProperties: false });
      for (const required of schema.required ?? []) {
        expect(schema.properties).toHaveProperty(required);
      }
      for (const [property, { description: explained }] of Object.entries<Record<string, unknown>>(schema.properties)) {
        expect(explained, `${name}.${property}`).toBeTruthy();
      }
    }
  });
});

describe("JSON-RPC handling", () => {
  it("answers ping and unknown methods", () => {
    expect(session.request("ping")).toEqual({ jsonrpc: "2.0", id: 1, result: {} });
    expect(session.request("nope").error).toEqual({ code: -32601, message: "Method not found" });
  });

  it("never replies to notifications, even with an id", () => {
    for (const method of ["notifications/initialized", "notifications/cancelled"]) {
      expect(session.send({ id: 5, method })).toEqual([]);
      expect(session.send({ method })).toEqual([]);
    }
    expect(session.send({ method: "tools/list" })).toEqual([]);
  });

  it("rejects malformed requests", () => {
    const invalid = (id: unknown) => [{ jsonrpc: "2.0", id, error: { code: -32600, message: "Invalid Request" } }];
    expect(session.send({ id: 1 })).toEqual(invalid(1));
    expect(session.send({ id: 1, method: 7 })).toEqual(invalid(1));
    expect(session.send({ id: { nested: true }, method: "ping" })).toEqual(invalid(null));
    for (const line of ["42", '"text"', "[]", "null"]) {
      expect(session.sendLine(line)).toEqual(invalid(null));
    }
    expect(session.sendLine("{")).toEqual([{ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }]);
    expect(session.sendLine("  ")).toEqual([]);
  });

  it("reports unexpected failures as internal errors, not parse errors", () => {
    const stderr = vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    vi.spyOn(store, "index").mockImplementation(() => {
      throw new Error("kaput");
    });
    expect(session.request("initialize").error).toEqual({ code: -32603, message: "Internal error" });
    expect(stderr).toHaveBeenCalledWith(expect.stringContaining("kaput"));
    // Even a failing notification gets no reply.
    expect(session.send({ method: "initialize" })).toEqual([]);
  });

  it("ignores responses sent by the client", () => {
    expect(session.send({ id: 4, result: {} })).toEqual([]);
    expect(session.send({ id: 4, error: { code: -1, message: "no" } })).toEqual([]);
  });

  it("answers a batch with one array, skipping notifications", () => {
    const initialized = { jsonrpc: "2.0", method: "notifications/initialized" };
    const batch = [{ jsonrpc: "2.0", id: 1, method: "ping" }, initialized, 7, { jsonrpc: "2.0", id: 2, method: "nope" }];
    expect(session.sendLine(JSON.stringify(batch))).toEqual([
      [
        { jsonrpc: "2.0", id: 1, result: {} },
        { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } },
        { jsonrpc: "2.0", id: 2, error: { code: -32601, message: "Method not found" } },
      ],
    ]);
    expect(session.sendLine(JSON.stringify([initialized]))).toEqual([]);
  });

  it("rejects cursors, since every list fits on one page", () => {
    for (const method of ["tools/list", "resources/list", "resources/templates/list"]) {
      expect(session.request(method, { cursor: "abc" }).error).toEqual({ code: -32602, message: "Invalid cursor" });
      expect(session.request(method, {}).error).toBeUndefined();
    }
  });
});

describe("tools/call", () => {
  it("runs tools that take no arguments", () => {
    for (const args of [undefined, null, {}]) {
      const { isError, payload } = session.call("solidworks_list_docsets", args);
      expect(isError).toBe(false);
      expect(payload.docsets).toHaveLength(1);
    }
  });

  it("reports bad arguments as tool errors the model can act on", () => {
    const invalid: Array<[Record<string, unknown>, string]> = [
      [{}, "query is required"],
      [{ query: 3 }, "query must be a string"],
      [{ query: " " }, "query must not be blank"],
      [{ query: "bar", categories: "api" }, "categories must be an array"],
      [{ query: "bar", categories: ["api", 1] }, "categories must be an array of strings"],
      [{ query: "bar", limit: "many" }, "limit must be an integer"],
      [{ query: "bar", limit: 0 }, "limit must be between 1 and 50"],
      [{ query: "bar", limit: "100000" }, "limit must be between 1 and 50"],
      [{ query: "bar", type: "methods" }, "type must be one of: method, property"],
      [{ query: "bar", format: "xml" }, "format must be one of: markdown, json"],
      [{ query: "bar", interface_name: "IFoo" }, "unknown argument 'interface_name' (did you mean 'interface'?)"],
      [{ query: "bar", page: 2 }, "accepted: query"],
    ];
    for (const [args, message] of invalid) {
      const { isError, payload } = session.call("solidworks_search_api", args);
      expect(isError, JSON.stringify(args)).toBe(true);
      expect(payload.error).toBe("Invalid arguments");
      expect(payload.message).toContain(message);
    }
    expect(session.call("solidworks_check_code", { code: "x".repeat(200_001) }).payload.message).toContain("200000");
    expect(session.call("solidworks_search_api", { query: "bar", categories: ["core"], limit: "5" })).toMatchObject({
      isError: false,
      payload: { total: 1 },
    });
  });

  it("flags lookups that find nothing", () => {
    expect(session.call("solidworks_lookup_method", { interface: "IFoo", member: "Nope" })).toMatchObject({
      isError: true,
      payload: { error: "Not found" },
    });
  });

  it("rejects what isn't a call: other tools, arguments that aren't an object", () => {
    for (const name of ["solidworks_nope", "", "constructor", "toString", "__proto__"]) {
      expect(session.request("tools/call", { name, arguments: {} }).error).toEqual({
        code: -32602,
        message: `Unknown tool: ${name}`,
      });
    }
    for (const args of ["nope", 7, ["query"]]) {
      expect(session.request("tools/call", { name: "solidworks_search_api", arguments: args }).error).toEqual({
        code: -32602,
        message: "arguments must be an object",
      });
    }
  });

  it("turns exceptions into tool errors that don't tell where the data is", () => {
    const file = `${store.root}/json/sldworksapi/interfaces/IFoo/Bar.json`;
    vi.spyOn(store, "search").mockImplementation(() => {
      throw new Error(`cannot open ${file}`);
    });
    const { isError, payload } = session.call("solidworks_search_api", { query: "bar" });
    expect(isError).toBe(true);
    expect(payload).toEqual({ error: "Internal error", message: "cannot open json/sldworksapi/interfaces/IFoo/Bar.json" });
  });
});

describe("the stateless protocol (2026-07-28)", () => {
  const VERSION = "io.modelcontextprotocol/protocolVersion";
  const CAPABILITIES = "io.modelcontextprotocol/clientCapabilities";
  const META = { [VERSION]: "2026-07-28", [CAPABILITIES]: {} };

  it("describes itself through server/discover", () => {
    const { result } = session.request("server/discover", { _meta: META });
    expect(result).toMatchObject({
      resultType: "complete",
      supportedVersions: ["2026-07-28"],
      capabilities: { tools: {}, resources: {}, completions: {} },
      cacheScope: "public",
    });
    expect(result.ttlMs).toBeGreaterThan(0);
    expect(result.instructions).toContain("solidworks_search_api");
    expect(result._meta["io.modelcontextprotocol/serverInfo"].name).toBe("solidworks-mcp");
  });

  it("lists and calls tools without a handshake", () => {
    const list = session.request("tools/list", { _meta: META }).result;
    expect(list).toMatchObject({ resultType: "complete", cacheScope: "public" });
    expect(list.tools).toHaveLength(TOOL_DEFINITIONS.length);

    const call = session.request("tools/call", { _meta: META, name: "solidworks_list_docsets" }).result;
    expect(call.resultType).toBe("complete");
    expect(JSON.parse(call.content[0].text)).toHaveProperty("docsets");
  });

  it("names the versions it supports when asked for another", () => {
    const { error } = session.request("tools/list", { _meta: { ...META, [VERSION]: "2099-01-01" } });
    expect(error).toEqual({
      code: -32022,
      message: "Unsupported protocol version",
      data: { supported: ["2026-07-28"], requested: "2099-01-01" },
    });
  });

  it("rejects requests without the required metadata", () => {
    expect(session.request("server/discover").error.code).toBe(-32602);
    expect(session.request("tools/list", { _meta: { [VERSION]: "2026-07-28" } }).error.code).toBe(-32602);
    expect(session.request("tools/list", { _meta: { [CAPABILITIES]: {} } }).error.code).toBe(-32602);
    expect(session.request("tools/list", { _meta: { ...META, [CAPABILITIES]: "none" } }).error.code).toBe(-32602);
  });

  it("drops methods the revision removed, while handshake clients keep them", () => {
    expect(session.request("ping", { _meta: META }).error.code).toBe(-32601);
    expect(session.request("ping").result).toEqual({});
    expect(session.request("tools/list", { _meta: { progressToken: 1 } }).result).not.toHaveProperty("resultType");
  });
});

describe("warmup", () => {
  const nextTurn = () => new Promise((resolve) => setImmediate(resolve));

  it("builds lazy structures after the handshake, not before", async () => {
    await nextTurn(); // What earlier tests have started.
    const warmup = vi.spyOn(store, "warmup");
    session.request("initialize");
    await nextTurn();
    expect(warmup).not.toHaveBeenCalled();

    session.send({ method: "notifications/initialized" });
    expect(warmup).not.toHaveBeenCalled();
    await nextTurn();
    expect(warmup).toHaveBeenCalledTimes(1);

    // Clients without a handshake begin with this.
    const _meta = { "io.modelcontextprotocol/protocolVersion": "2026-07-28", "io.modelcontextprotocol/clientCapabilities": {} };
    session.request("server/discover", { _meta });
    await nextTurn();
    expect(warmup).toHaveBeenCalledTimes(2);
  });

  it("survives a failing warmup", async () => {
    const stderr = vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    vi.spyOn(store, "warmup").mockImplementation(() => {
      throw new Error("disk on fire");
    });
    session.send({ method: "notifications/initialized" });
    await nextTurn();
    expect(stderr).toHaveBeenCalledWith(expect.stringContaining("disk on fire"));
  });
});
