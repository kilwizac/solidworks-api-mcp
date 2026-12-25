import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterAll } from "vitest";

import { MCPServer } from "../server/solidworks_mcp_server";
import { DataStore } from "../server/store";
import { resolveDataRoot } from "../server/util";

/** The documentation in this repository. */
export const corpusRoot = resolveDataRoot(undefined);

const temporaryRoots: string[] = [];
afterAll(() => temporaryRoots.forEach((root) => fs.rmSync(root, { recursive: true, force: true })));

/** A directory with the given files (text, or data to write as JSON), removed after the tests. */
export function temporaryRoot(files: Record<string, unknown> = {}): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "sw-mcp-"));
  temporaryRoots.push(root);
  for (const [name, content] of Object.entries(files)) {
    const file = path.join(root, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, typeof content === "string" ? content : JSON.stringify(content));
  }
  return root;
}

export interface PageSpec {
  /** `IFoo`, `IFoo.Bar`, `swFoo_e`, or the title of a guide. */
  id: string;
  /** By default what the id looks like. */
  type?: string;
  docset?: string;
  summary?: string;
  keywords?: string[];
  categories?: string[] | null;
  /** What the JSON page holds. */
  data?: Record<string, unknown>;
}

/** A small corpus in the layout of the real one, with these pages and derived indexes. */
export function makeCorpus(pages: readonly PageSpec[], derived: Record<string, unknown> = {}): string {
  const docsets: Record<string, { interfaces: Record<string, any>; enums: Record<string, string> }> = {};
  const files: Record<string, unknown> = { ...derived };
  const documents = pages.map(({ id, type, docset, summary = "", keywords = [], categories = [], data = {} }) => {
    const [owner = "", member] = id.split(".");
    const kind = type ?? (member ? "method" : /_e$/.test(id) ? "enum" : /^I[A-Z]/.test(id) ? "interface" : "pattern");
    const home = docset ?? (kind === "enum" ? "swconst" : kind === "pattern" ? "progguide" : "sldworksapi");
    const { interfaces, enums } = (docsets[home] ??= { interfaces: {}, enums: {} });
    let file = `patterns/${id.toLowerCase().replaceAll(" ", "-")}.md`;
    if (kind === "enum") {
      file = enums[id] = `enums/${id}.md`;
    } else if (kind !== "pattern") {
      const entry = (interfaces[owner] ??= { file: `interfaces/${owner}/_interface.md`, members: {} });
      file = member ? (entry.members[member] = `interfaces/${owner}/${member}.md`) : entry.file;
    }
    files[`${home}/${file}`] = `# ${id}\n\n${summary}\n`;
    files[`json/${home}/${file.replace(/\.md$/, ".json")}`] = { frontmatter: { type: kind, docset: home }, title: id, ...data };
    return {
      id, path: file, type: kind, docset: home, summary, keywords, categories,
      title: member ?? id,
      interface: kind === "enum" || kind === "pattern" ? "" : owner,
    };
  });
  return temporaryRoot({ "_index.json": { solidworks_version: "2025", docsets }, "_search_index.json": { documents }, ...files });
}

export function makeStore(pages: readonly PageSpec[], derived: Record<string, unknown> = {}): DataStore {
  return new DataStore(makeCorpus(pages, derived));
}

export type Message = Record<string, any>;

/** A server to talk to line by line, as over stdio. */
export class Session {
  readonly server: MCPServer;
  private readonly lines: string[] = [];

  constructor(store: DataStore) {
    this.server = new MCPServer(store, (line) => this.lines.push(line));
  }

  /** Sends one line and returns the lines that came back. */
  sendLine(line: string): Message[] {
    this.lines.length = 0;
    this.server.handleLine(line);
    return this.lines.map((reply) => JSON.parse(reply) as Message);
  }

  send(message: Message): Message[] {
    return this.sendLine(JSON.stringify({ jsonrpc: "2.0", ...message }));
  }

  /** The reply to a request. */
  request(method: string, params?: unknown): Message {
    return this.send({ id: 1, method, params })[0] as Message;
  }

  /** What a tool answers, and whether it says that it failed. */
  call(name: string, args?: unknown): { isError: boolean; payload: Message } {
    const { result } = this.request("tools/call", { name, arguments: args });
    return { isError: result.isError === true, payload: JSON.parse(result.content[0].text) as Message };
  }
}
