import fs from "node:fs";

import { describe, expect, it } from "vitest";

import { Outbox } from "../server/outbox";
import { DataStore, MCPServer, resolve_data_root } from "../server/solidworks_mcp_server";

const root = resolve_data_root(undefined);
const STATELESS = {
  _meta: {
    "io.modelcontextprotocol/protocolVersion": "2026-07-28",
    "io.modelcontextprotocol/clientCapabilities": {},
  },
};
const PAGE = "solidworks://docs/";

describe.skipIf(!fs.existsSync(root))("browsing the documentation", () => {
  const chunks: string[] = [];
  const stream = { write: (chunk: string) => chunks.push(chunk) > 0, once: () => undefined };
  const server = new MCPServer(new DataStore(root), new Outbox(() => stream));
  const { tools } = server;
  const request = (method: string, params?: Record<string, unknown>): Record<string, any> => {
    chunks.length = 0;
    server.handle_raw_line(JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }));
    return JSON.parse(chunks.join("")) as Record<string, any>;
  };

  /** Follows next_offset to the end, collecting `field` from every page. */
  function collect(call: (offset: number) => Record<string, any>, field: string): { items: any[]; total: number } {
    const items: any[] = [];
    let offset: number | undefined = 0;
    let total = 0;
    while (offset !== undefined) {
      const result: Record<string, any> = call(offset);
      items.push(...result[field]);
      total = result.total;
      offset = result.next_offset;
    }
    return { items, total };
  }

  describe("paging", () => {
    it("reaches every search match exactly once", () => {
      const { items, total } = collect(
        (offset) => tools.search_api({ query: "mate", limit: 50, offset }),
        "results",
      );
      expect(total).toBeGreaterThan(500);
      expect(items).toHaveLength(total);
      expect(new Set(items.map((hit) => hit.doc.id)).size).toBe(total);
    });

    it("covers names, enum members, examples and related members", () => {
      const lists: Array<[(offset: number) => Record<string, any>, string]> = [
        [(offset) => tools.list_names({ docset: "swconst", limit: 300, offset }), "names"],
        [(offset) => tools.get_enum_values({ enum: "swUserPreferenceToggle_e", offset }), "values"],
        [(offset) => tools.get_examples({ query: "drawing", limit: 50, offset }), "examples"],
        [
          (offset) =>
            tools.get_examples({ interface: "IModelDocExtension", member: "SelectByID2", limit: 7, offset }),
          "examples",
        ],
        [
          (offset) =>
            tools.find_related({ interface: "IModelDocExtension", member: "SelectByID2", limit: 4, offset }),
          "related",
        ],
      ];
      for (const [call, field] of lists) {
        const { items, total } = collect(call, field);
        expect(total).toBeGreaterThan(5);
        expect(items).toHaveLength(total);
        expect(new Set(items.map((item) => JSON.stringify(item))).size).toBe(total);
      }
    });

    it("ends cleanly at or past the last item", () => {
      const past = tools.search_api({ query: "SelectByID2", offset: 1_000_000 });
      expect(past.results).toEqual([]);
      expect(past).not.toHaveProperty("next_offset");
    });
  });

  describe("interface members", () => {
    it("lists every member on the interface's page, obsolete ones apart", () => {
      const members = tools.get_interface_members({ interface: "IAssemblyDoc" }).members as string[];
      const content = String(tools.get_page({ id: "IAssemblyDoc" }).content);
      expect(members.length).toBeGreaterThan(150);
      expect(members.filter((name) => !content.includes(`\`${name}\``))).toEqual([]);
      expect(content).toContain("- `CreateMate`: Creates a mate with the specified feature data object.");
      expect(content.indexOf("`AddMate5`")).toBeGreaterThan(content.indexOf("## Obsolete members"));
      expect(content).not.toMatch(/common.members/i);
    });

    it("describes members on request and filters by description", () => {
      const result = tools.get_interface_members({
        interface: "ISketchManager",
        filter: "circle",
        details: true,
      });
      const members = result.members as Array<Record<string, unknown>>;
      expect(result.total).toBe(members.length);
      expect(members).toContainEqual(expect.objectContaining({ name: "CreateCircle", type: "method" }));
      expect(members.every((member) => String(member.summary).length > 0)).toBe(true);
      expect(
        tools.get_interface_members({ interface: "ISketchManager", filter: "circle" }).members,
      ).toEqual(members.map((member) => member.name));
    });

    it("describes listed names on request", () => {
      const { names } = tools.list_names({ filter: "ISketchManager", details: true });
      expect(names).toEqual([
        { name: "ISketchManager", summary: "Provides access to sketch-creation routines." },
      ]);
    });
  });

  describe("resources", () => {
    it("are advertised to both kinds of client", () => {
      const expected = { resources: {}, completions: {} };
      expect(request("initialize", {}).result.capabilities).toMatchObject(expected);
      expect(request("server/discover", STATELESS).result.capabilities).toMatchObject(expected);
    });

    it("list the guides, each of which can be read", () => {
      const { resources } = request("resources/list").result;
      expect(resources.map((resource: { name: string }) => resource.name)).toContain("Persistent Reference IDs");
      for (const { uri } of resources) {
        const { contents } = request("resources/read", { uri }).result;
        expect(contents).toEqual([{ uri, mimeType: "text/markdown", text: expect.stringContaining("# ") }]);
      }
    });

    it("read any page through the template", () => {
      const { resourceTemplates } = request("resources/templates/list").result;
      expect(resourceTemplates[0].uriTemplate).toBe(`${PAGE}{id}`);
      const { result } = request("resources/read", { ...STATELESS, uri: `${PAGE}ISketchManager` });
      expect(result).toMatchObject({ resultType: "complete", cacheScope: "public" });
      expect(result.contents[0].text).toContain("`CreateCircle`");
    });

    it("report a missing resource with each era's error code", () => {
      for (const uri of [`${PAGE}INope`, `${PAGE}%E0%A4%A`, "file:///etc/passwd", `${PAGE}..%2F..%2Fpackage.json`]) {
        expect(request("resources/read", { uri }).error).toMatchObject({ code: -32002, data: { uri } });
        expect(request("resources/read", { ...STATELESS, uri }).error.code).toBe(-32602);
      }
    });

    it("complete page ids, best match first", () => {
      const complete = (value: string) =>
        request("completion/complete", {
          ref: { type: "ref/resource", uri: `${PAGE}{id}` },
          argument: { name: "id", value },
        }).result.completion;
      expect(complete("isketchm").values[0]).toBe("ISketchManager");
      expect(complete("SelectByID2").values).toContain("IModelDocExtension.SelectByID2");
      expect(complete("ISketchManagr").values).toContain("ISketchManager");
      expect(complete("i")).toMatchObject({ hasMore: true });
      expect(complete("i").values).toHaveLength(100);
      expect(request("completion/complete", { ref: { type: "ref/prompt", name: "x" } }).error.code).toBe(-32602);
    });
  });
});
