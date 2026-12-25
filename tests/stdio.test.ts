import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { makeCorpus, temporaryRoot, type Message } from "./helpers";

const SERVER = fileURLToPath(new URL("../server/solidworks_mcp_server.ts", import.meta.url));

/** Runs the server as a client does, with `chunks` arriving on stdin one after another. */
async function run(root: string, chunks: readonly Uint8Array[]): Promise<{ code: number | null; replies: Message[]; stderr: string }> {
  const child = spawn("bun", [SERVER], { env: { ...process.env, SW_API_DATA_ROOT: root } });
  let stdout = "";
  let stderr = "";
  child.stdout.setEncoding("utf8").on("data", (text: string) => (stdout += text));
  child.stderr.setEncoding("utf8").on("data", (text: string) => (stderr += text));
  const closed = new Promise<number | null>((resolve, reject) => child.on("close", resolve).on("error", reject));
  child.stdin.on("error", () => undefined); // The server may be gone before it has read everything.
  for (const chunk of chunks) {
    child.stdin.write(chunk);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  child.stdin.end();
  const code = await closed;
  return { code, stderr, replies: stdout.split("\n").filter(Boolean).map((line) => JSON.parse(line) as Message) };
}

const line = (message: Message): Uint8Array => Buffer.from(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
const search = (id: number, query: string): Uint8Array =>
  line({ id, method: "tools/call", params: { name: "solidworks_search_api", arguments: { query } } });

describe("stdio transport", { timeout: 30_000 }, () => {
  it("serves a full session and exits cleanly when stdin closes", async () => {
    const { code, replies, stderr } = await run(makeCorpus([{ id: "IFoo.Bar", summary: "Does the bar thing." }]), [
      line({ id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } }),
      line({ method: "notifications/initialized" }),
      line({ id: 2, method: "tools/list" }),
      search(3, "bar"),
    ]);
    expect(stderr).toBe("");
    expect(code).toBe(0);
    expect(replies.map(({ id }) => id)).toEqual([1, 2, 3]);
    expect(replies[0]?.result.protocolVersion).toBe("2025-06-18");
    expect(JSON.parse(replies[2]?.result.content[0].text).results).toMatchObject([{ doc: { id: "IFoo.Bar" } }]);
  });

  it("ends a message at a newline only, wherever the chunks end", async () => {
    // U+2028 separates lines elsewhere, but is an ordinary character in JSON.
    const message = Buffer.from(search(1, "bär\u2028baz"));
    const middle = message.indexOf("ä") + 1; // Inside the two bytes of "ä".
    const last = Buffer.from(search(2, "bar")).subarray(0, -1); // Without its newline.
    const { replies } = await run(makeCorpus([{ id: "IFoo.Bar" }]), [message.subarray(0, middle), message.subarray(middle), last]);
    expect(replies.map(({ id, error }) => [id, error])).toEqual([[1, undefined], [2, undefined]]);
  });

  it("says what is wrong with the data root", async () => {
    const missing = await run(path.join(temporaryRoot(), "nowhere"), []);
    expect(missing.code).toBe(1);
    expect(missing.stderr).toContain("Data root not found");

    const empty = await run(temporaryRoot({ "_index.json": {} }), []);
    expect(empty.code).toBe(1);
    expect(empty.stderr).toContain("is missing _search_index.json");
  });
});
