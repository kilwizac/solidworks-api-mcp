import { describe, expect, it } from "vitest";

import { DataStore } from "../server/store";
import { corpusRoot, Session } from "./helpers";

const PAGE = "solidworks://docs/";
const STATELESS = {
  _meta: {
    "io.modelcontextprotocol/protocolVersion": "2026-07-28",
    "io.modelcontextprotocol/clientCapabilities": {},
  },
};

describe("resources", () => {
  const session = new Session(new DataStore(corpusRoot));

  it("list the guides, each of which can be read", () => {
    const { resources } = session.request("resources/list").result;
    const names = resources.map(({ name }: { name: string }) => name);
    expect(names).toEqual(expect.arrayContaining(["Persistent Reference IDs", "Release Notes 2026", "System Options > Export > STEP"]));
    expect(names).not.toContain("ISketchManager");
    for (const { uri } of resources) {
      expect(session.request("resources/read", { uri }).result.contents).toEqual([
        { uri, mimeType: "text/markdown", text: expect.stringContaining("# ") },
      ]);
    }
  });

  it("read any page through the template", () => {
    const { resourceTemplates } = session.request("resources/templates/list").result;
    expect(resourceTemplates).toMatchObject([{ uriTemplate: `${PAGE}{id}` }]);
    const { result } = session.request("resources/read", { ...STATELESS, uri: `${PAGE}ISketchManager` });
    expect(result).toMatchObject({ resultType: "complete", cacheScope: "public" });
    expect(result.contents[0].text).toContain("`CreateCircle`");
  });

  it("report a missing resource with each era's error code", () => {
    for (const uri of [`${PAGE}INope`, `${PAGE}%E0%A4%A`, "file:///etc/passwd", `${PAGE}..%2F..%2Fpackage.json`]) {
      expect(session.request("resources/read", { uri }).error).toMatchObject({ code: -32002, data: { uri } });
      expect(session.request("resources/read", { ...STATELESS, uri }).error.code).toBe(-32602);
    }
    expect(session.request("resources/read", { uri: 7 }).error.code).toBe(-32602);
  });

  it("complete page ids, best match first", () => {
    const ref = { type: "ref/resource", uri: `${PAGE}{id}` };
    const complete = (value: unknown) => session.request("completion/complete", { ref, argument: { name: "id", value } });
    const values = (value: string): string[] => complete(value).result.completion.values;
    expect(values("isketchm")[0]).toBe("ISketchManager");
    expect(values("SelectByID2")).toContain("IModelDocExtension.SelectByID2");
    expect(values("ISketchManagr")).toContain("ISketchManager");
    expect(values("i")).toHaveLength(100);
    expect(complete("i").result.completion.hasMore).toBe(true);
    expect(complete("i").result.completion.total).toBeGreaterThan(100);
    expect(complete(7).error.code).toBe(-32602);
    expect(session.request("completion/complete", { ref, argument: { name: "name", value: "i" } }).error.code).toBe(-32602);
    expect(session.request("completion/complete", { ref: { type: "ref/prompt", name: "x" } }).error.code).toBe(-32602);
  });
});
