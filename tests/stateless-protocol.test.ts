import { describe, expect, it } from "vitest";

import { Outbox } from "../server/outbox";
import { MCPServer, SolidWorksTools, type DataStoreLike } from "../server/solidworks_mcp_server";

const VERSION = "io.modelcontextprotocol/protocolVersion";
const CAPABILITIES = "io.modelcontextprotocol/clientCapabilities";
const META = { [VERSION]: "2026-07-28", [CAPABILITIES]: {} };

const store: DataStoreLike = {
  root: "",
  index: () => ({ docsets: { sldworksapi: {} } }),
  json_index: () => ({ docsets: { sldworksapi: {} } }),
  examples_map: () => ({}),
  progguide_titles: () => ({}),
  resolve_member_path: () => null,
  resolve_interface_path: () => null,
  resolve_enum_path: () => null,
  search_api_scored: () => [],
};

function request(method: string, params?: Record<string, unknown>): Record<string, any> {
  const chunks: string[] = [];
  const stream = { write: (chunk: string) => chunks.push(chunk) > 0, once: () => undefined };
  const server = new MCPServer(store, new Outbox(() => stream));
  server.handle_raw_line(JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }));
  return JSON.parse(chunks.join("")) as Record<string, any>;
}

describe("stateless protocol (2026-07-28)", () => {
  it("describes itself through server/discover", () => {
    const { result } = request("server/discover", { _meta: META });
    expect(result).toMatchObject({
      resultType: "complete",
      supportedVersions: ["2026-07-28"],
      capabilities: { tools: {} },
      cacheScope: "public",
    });
    expect(result.ttlMs).toBeGreaterThan(0);
    expect(result.instructions).toContain("solidworks_search_api");
    expect(result._meta["io.modelcontextprotocol/serverInfo"].name).toBe("solidworks-mcp");
  });

  it("lists and calls tools without a handshake", () => {
    const list = request("tools/list", { _meta: META }).result;
    expect(list.resultType).toBe("complete");
    expect(list.tools).toHaveLength(SolidWorksTools.definitions.length);
    expect(list).toHaveProperty("ttlMs");

    const call = request("tools/call", { _meta: META, name: "solidworks_list_docsets" }).result;
    expect(call.resultType).toBe("complete");
    expect(JSON.parse(call.content[0].text)).toHaveProperty("docsets");
  });

  it("names the versions it supports when asked for another", () => {
    const { error } = request("tools/list", { _meta: { ...META, [VERSION]: "2099-01-01" } });
    expect(error).toEqual({
      code: -32022,
      message: "Unsupported protocol version",
      data: { supported: ["2026-07-28"], requested: "2099-01-01" },
    });
  });

  it("rejects requests without the required metadata", () => {
    expect(request("server/discover").error.code).toBe(-32602);
    expect(request("tools/list", { _meta: { [VERSION]: "2026-07-28" } }).error.code).toBe(-32602);
  });

  it("drops methods the revision removed, while handshake clients keep them", () => {
    expect(request("ping", { _meta: META }).error.code).toBe(-32601);
    expect(request("ping").result).toEqual({});
    expect(request("tools/list", { _meta: { progressToken: 1 } }).result).not.toHaveProperty("resultType");
  });
});
