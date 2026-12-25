import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export function asRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

export function getString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function asStringList(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((entry): entry is string => typeof entry === "string");
}

export function hasOwn(record: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(record, key);
}

/**
 * An API name without the namespace code may put in front of it:
 * `SolidWorks.Interop.sldworks.IModelDoc2` and VBA's `SldWorks.ModelDoc2`.
 */
export function stripNamespace(name: string): string {
  return name.trim().replace(/^(?:SolidWorks\.Interop\.\w+|SldWorks|SwConst|SwPublished|SwCommands|SwDimXpert|SwMotionStudy)\.(?=\w)/i, "");
}

/** Lowercased name -> canonical name, first spelling wins. */
export function buildNameLookup(names: Iterable<string>): Map<string, string> {
  const lookup = new Map<string, string>();
  for (const name of names) {
    const lowered = name.toLowerCase();
    if (!lookup.has(lowered)) {
      lookup.set(lowered, name);
    }
  }
  return lookup;
}

export function loadJson(filePath: string): unknown {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

/** Whether an example's link is a help page of its own, not a reference to another API topic. */
export function isExamplePage(href: unknown): href is string {
  return typeof href === "string" && /^[^/:#]+\.html?$/i.test(href);
}

/** `DPartDocEvents_FileSaveNotifyEventHandler` -> the event, and the interface whose objects raise it. */
export function eventOf(handler: string): { source: string; event: string } | undefined {
  const [, source, event] = /^D(\w+?)Events_(\w+?)(?:EventHandler)?$/.exec(handler) ?? [];
  return source && event ? { source: `I${source}`, event } : undefined;
}

/** Event handlers (`DPartDocEvents_...EventHandler`) are pages of their own, indexed among the interfaces. */
export function isEventHandler(name: string): boolean {
  return /^D\w+Events_/.test(name);
}

/** Text on a single line, for lists. */
export function oneLine(text: unknown): string {
  return getString(text).replace(/\s+/g, " ").trim();
}

/** Resolves `segments` under `root`, or returns null if the result would escape it. */
export function resolveWithinRoot(root: string, ...segments: string[]): string | null {
  const fullPath = path.resolve(root, ...segments);
  const relative = path.relative(root, fullPath);
  if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    return null;
  }
  return fullPath;
}

export function resolveDataRoot(envValue?: string | null): string {
  if (envValue) {
    return path.resolve(envValue);
  }
  const currentFile = fileURLToPath(import.meta.url);
  return path.resolve(path.dirname(currentFile), "..", "solidworks-api");
}
