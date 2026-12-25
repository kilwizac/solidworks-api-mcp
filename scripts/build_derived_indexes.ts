import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import type { EnumMemberIndex, ExampleEntry } from "../server/types";
import { asRecord, asStringList, getString, isExamplePage, resolve_data_root } from "../server/util";

/**
 * Rebuilds the lookup files the server derives from the JSON pages:
 *
 * - `_enum_members.json`: enum -> member -> numeric value ("" when the docs omit it)
 * - `_examples.json`: every published example with its help page and the members it uses
 *
 * Run `bun run build:indexes` after changing the corpus.
 */

function readJson(file: string): Record<string, unknown> {
  return asRecord(JSON.parse(fs.readFileSync(file, "utf8")));
}

function jsonFiles(directory: string): string[] {
  return fs
    .readdirSync(directory)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => path.join(directory, name));
}

export function buildEnumMembers(root: string): EnumMemberIndex {
  const index: EnumMemberIndex = {};
  for (const file of jsonFiles(path.join(root, "json", "swconst", "enums"))) {
    const page = readJson(file);
    const members: Record<string, string> = {};
    for (const entry of Array.isArray(page.values) ? page.values : []) {
      const { member, value } = asRecord(entry);
      if (typeof member === "string") {
        members[member] = getString(value);
      }
    }
    index[getString(page.title)] = members;
  }
  return index;
}

export function buildExamples(root: string): ExampleEntry[] {
  const pages = new Map<string, string>();
  const interfaces = path.join(root, "json", "sldworksapi", "interfaces");
  for (const name of fs.readdirSync(interfaces).sort()) {
    for (const file of jsonFiles(path.join(interfaces, name))) {
      const { examples } = readJson(file);
      for (const entry of Array.isArray(examples) ? examples : []) {
        const { title, href } = asRecord(entry);
        if (typeof title === "string" && isExamplePage(href) && !pages.has(title)) {
          pages.set(title, href);
        }
      }
    }
  }

  const members = new Map<string, string[]>();
  let current: string[] | undefined;
  const index = readJson(path.join(root, "json", "sldworksapi", "patterns", "examples-index.json"));
  for (const line of asStringList(index.body)) {
    if (line.startsWith("## ")) {
      current = [];
      members.set(line.slice(3).trim(), current);
      continue;
    }
    const member = /^- `([^`]+)`/.exec(line)?.[1];
    if (member) {
      current?.push(member);
    }
  }

  const examples: ExampleEntry[] = [];
  for (const [title, used] of members) {
    const page = pages.get(title);
    if (page) {
      examples.push({ title, page, members: used });
    }
  }
  return examples;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve_data_root(process.env.SW_API_DATA_ROOT);
  const write = (name: string, data: unknown): void =>
    fs.writeFileSync(path.join(root, name), `${JSON.stringify(data, null, 1)}\n`);
  write("_enum_members.json", buildEnumMembers(root));
  write("_examples.json", buildExamples(root));
}
