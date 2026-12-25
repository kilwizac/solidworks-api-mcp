import type { CheerioAPI } from "cheerio";
import type { AnyNode, Element } from "domhandler";

import type { Topic } from "../fetch_help";
import { cleanText, parse, toMarkdown } from "./prose";

/** Reads one page of the published reference help into its parts. */

export interface Parameter {
  name: string;
  type: string;
  description: string;
}

export interface ReferenceTopic {
  /** "Method", "Property", "Interface", "Enumeration" or "Delegate", from the title. */
  kind: string;
  description: string;
  signature: string;
  isReadOnly: boolean;
  parameters: Parameter[];
  returnType: string;
  returns: string;
  remarks: string;
  examples: Array<{ title: string; href: string }>;
  /** What the example section says besides linking to examples. */
  exampleNotes: string;
  /** Whether the page has example code of its own. */
  hasInlineExample: boolean;
  /** What returns the object, each as the names it may go by, the likeliest first. */
  accessors: string[][];
  /** Accessors that take more than a call: "IFoo::Bar and then IFeature::GetSpecificFeature2". */
  accessorNotes: string[];
  seeAlso: string[];
  /** The release that introduced it, in the words of the help. */
  availability: string;
  /** Enum members with their description, which begins with the number where the help states it. */
  values: Array<{ member: string; description: string }>;
}

const SYSTEM_TYPES: Record<string, string> = {
  bool: "Boolean", byte: "Byte", char: "Char", decimal: "Decimal", double: "Double", float: "Single", int: "Int32", int16: "Int16", int64: "Int64",
  long: "Int64", object: "Object", short: "Int16", single: "Single", string: "String", uint: "UInt32", ulong: "UInt64", ushort: "UInt16",
};

/** C# keywords as the help spells them (`System.bool`) -> the .NET type names. */
function normalizeTypes(signature: string): string {
  return signature.replace(/\bSystem\.(\w+)\b/g, (type, name: string) => {
    const mapped = SYSTEM_TYPES[name.toLowerCase()];
    return mapped ? `System.${mapped}` : type;
  });
}

/** A link to a reference page -> `IModelDoc2`, `IModelDoc2.GetTitle` or `swDocumentTypes_e`. */
export function idFromHref(href: string): string | undefined {
  const page = decodeURIComponent(href.split(/[?#]/)[0] ?? "").split("/").at(-1) ?? "";
  const [, type, member] = /^SolidWorks\.Interop\.\w+~SolidWorks\.Interop\.\w+\.(\w+)(?:~(\w+))?\.html?$/i.exec(page) ?? [];
  if (!type || (!member && /_(?:members|methods|properties|events|namespace)$/i.test(type))) {
    return undefined;
  }
  return member ? `${type}.${member}` : type;
}

/** What "See Also" names, by link or only by name. */
function seeAlsoIn($: CheerioAPI): string[] {
  const element = $("#seealsoSection");
  const linked = element.find("a[href]").toArray().flatMap((link) => idFromHref($(link).attr("href") ?? "") ?? []);
  const rest = element.clone();
  rest.find("a").remove();
  const named = Array.from(rest.text().matchAll(/\b([ID][A-Z]\w+)\s*::\s*(\w+)/g), ([, owner, member]) => `${owner}.${member}`);
  return [...new Set([...linked, ...named])];
}

function section($: CheerioAPI, id: string): Element | undefined {
  return $(`#${id}`).get(0) as Element | undefined;
}

/** What follows the heading `label` inside the syntax section or right after it, up to the next heading. */
function afterHeading($: CheerioAPI, label: RegExp): AnyNode[] {
  const heading = $("h4")
    .toArray()
    .find((element) => label.test(cleanText($(element).text())));
  const nodes: AnyNode[] = [];
  for (let node = heading?.next ?? null; node; node = node.next) {
    if (node.type === "tag" && /^h[1-6]$/.test(node.name)) {
      break;
    }
    nodes.push(node);
  }
  return nodes;
}

function readParameters($: CheerioAPI, signature: string): Parameter[] {
  const list = /\(([\s\S]*)\)/.exec(signature)?.[1] ?? "";
  const described = new Map<string, string>();
  for (const node of afterHeading($, /^Parameters$/i)) {
    if (node.type !== "tag" || node.name !== "dl") {
      continue;
    }
    let name = "";
    for (const child of node.children) {
      if (child.type === "tag" && child.name === "dt") {
        name = cleanText($(child).text());
      } else if (child.type === "tag" && child.name === "dd" && name) {
        const text = [described.get(name.toLowerCase()), toMarkdown($, child.children)];
        described.set(name.toLowerCase(), text.filter(Boolean).join("\n\n"));
      }
    }
  }
  return list
    .split(",")
    .map((entry) => cleanText(entry))
    .filter(Boolean)
    .map((entry) => {
      const words = entry.split(" ");
      const name = words.at(-1) ?? "";
      const type = words.slice(0, -1).join(" ").replace(/^(?:ref|out|in)\s+/, "");
      return { name, type, description: described.get(name.toLowerCase()) ?? "" };
    });
}

const EARLY_REVISIONS: Record<number, string> = { 8: "2000", 9: "2001", 10: "2001Plus" };

/**
 * "SOLIDWORKS 2024 SP0, Revision Number 32" -> "2024 SP0". The pages spell this in dozens of
 * ways, a few with a typo in the year; FCS, the first customer ship, is SP0, and before 2000
 * years have two digits.
 */
export function parseAvailability(text: string): string {
  const [, written, plus] = /\b((?:19|20)\d\d|9\d)(?!\d|\.)\s*(Pl?us)?/i.exec(text.replace(/\bRev[\s\S]*$/i, "")) ?? [];
  const revision = Number(/\bRev\w*\s*(?:\w+\s*)?(\d+)/i.exec(text)?.[1] ?? 0);
  // Revision 11 is SOLIDWORKS 2003, and one more followed every year.
  const byRevision = revision >= 11 ? String(1992 + revision) : (EARLY_REVISIONS[revision] ?? "");
  const year = written ? (written.length === 2 ? `19${written}` : written) : byRevision;
  if (!year) {
    return "";
  }
  const pack = /\bSP\s*(\d+(?:\.\d+)?)/i.exec(text)?.[1];
  const release = `${year}${plus ? "Plus" : ""}`;
  return pack ? `${release} SP${Number(pack)}` : /FCS/i.test(text) ? `${release} SP0` : release;
}

/** Some accessors aren't links, and some links lead to another member than the one they name. */
function accessorsIn($: CheerioAPI): string[][] {
  const element = $("#accessorsSection").first();
  const named = Array.from(cleanText(element.text()).matchAll(/\b([A-Z]\w+)\s*::\s*(\w+)/g), ([, owner, member]) => [
    `${owner}.${member}`,
    `I${owner}.${member}`,
  ]);
  const linked = element
    .find("a[href]")
    .toArray()
    .flatMap((link) => {
      const [, owner, member] = /^([ID][A-Z]\w+)\s*::\s*(\w+)$/.exec(cleanText($(link).text())) ?? [];
      const target = idFromHref($(link).attr("href") ?? "");
      const candidates = [owner && member ? `${owner}.${member}` : undefined, target].filter((id) => id !== undefined);
      return candidates.length > 0 ? [candidates] : [];
    });
  return [...linked, ...named];
}

/** The paragraphs of the accessors section that say more than names. */
function accessorNotesIn($: CheerioAPI): string[] {
  return $("#accessorsSection")
    .find("p, li")
    .toArray()
    .map((element) => cleanText($(element).text()))
    .filter((text) => /[a-z]{3}/.test(text.replace(/\w+\s*::\s*\w+|\b[ID][A-Z]\w+|\b(?:and|property|methods?)\b/gi, "")));
}

const CODE = /^\s*(?:Dim|Sub|Public|Private|Set|Option Explicit|using|#include|CComPtr|HRESULT)\b|;\s*$|\bEnd Sub\b/m;

/** The example section holds links, but on some pages also code or rules for using the member. */
function readExampleSection($: CheerioAPI): { exampleNotes: string; hasInlineExample: boolean } {
  const element = section($, "exampleSection");
  if (!element) {
    return { exampleNotes: "", hasInlineExample: false };
  }
  const rest = $(element).clone();
  for (const link of rest.find("a[href]").toArray()) {
    // The examples are listed on their own; a link in a sentence is part of it.
    const sentence = $(link).closest("p, li, td, div").clone();
    sentence.find("a").remove();
    if (idFromHref($(link).attr("href") ?? "") !== undefined || /[a-z]{2} [a-z]/i.test(cleanText(sentence.text()))) {
      $(link).replaceWith($(link).text());
    } else {
      $(link).remove();
    }
  }
  const code = rest.find("pre");
  const hasPre = cleanText(code.text()) !== "";
  code.remove();
  const text = toMarkdown($, rest.get(0)?.children ?? []);
  const hasInlineExample = hasPre || CODE.test(text);
  return { exampleNotes: hasInlineExample || !/\w{3,} \w+ \w+/.test(text) ? "" : text, hasInlineExample };
}

function readValues($: CheerioAPI): ReferenceTopic["values"] {
  return $("#enummembersSection table.FilteredItemListTable tr")
    .toArray()
    .flatMap((row) => {
      const cells = $(row).children("td").toArray();
      if (cells.length < 2) {
        return [];
      }
      const member = cleanText($(cells[0] as Element).text());
      return member ? [{ member, description: toMarkdown($, (cells[1] as Element).children) }] : [];
    });
}

export function readReferenceTopic(topic: Topic): ReferenceTopic {
  const $ = parse(topic.html);
  const kind = /\b(Method|Property|Interface|Enumeration|Delegate)\b(?=[^A-Za-z]*(?:\(|$))/.exec(topic.title)?.[1] ?? "";
  const body = $("#mainbody").last().get(0) as Element | undefined;
  const intro: AnyNode[] = [];
  for (const node of body?.children ?? []) {
    if (node.type === "tag" && node.name === "h1") {
      break;
    }
    intro.push(node);
  }
  const syntax = (language: string): string =>
    $(`#Syntax_${language} pre`).first().text().replaceAll("\u00a0", " ").replace(/\s+/g, " ").trim();
  const signature = normalizeTypes(syntax("CS")).replace(/\( /g, "(").replace(/ ([,)])/g, "$1");
  const vb = syntax("VB");
  const text = (id: string): string => toMarkdown($, section($, id)?.children ?? []);
  const returns = toMarkdown($, afterHeading($, /^(?:Return|Property) Value$/i));
  const { exampleNotes, hasInlineExample } = readExampleSection($);
  return {
    kind,
    description: toMarkdown($, intro),
    signature: kind === "Method" || kind === "Property" || kind === "Delegate" ? signature : "",
    isReadOnly: /\bReadOnly Property\b/i.test(vb),
    parameters: kind === "Method" || kind === "Property" || kind === "Delegate" ? readParameters($, signature) : [],
    returnType:
      /^(?:public delegate )?(.+?) \w+\s*[({]/.exec(signature)?.[1] ?? "",
    returns,
    remarks: [text("remarksSection"), text("requirementsSection")].filter(Boolean).join("\n\n"),
    examples: $("#exampleSection a[href]")
      .toArray()
      .map((link) => ({ title: cleanText($(link).text()), href: $(link).attr("href") ?? "" }))
      .filter(({ title, href }) => title !== "" && href !== ""),
    exampleNotes,
    hasInlineExample,
    accessors: accessorsIn($),
    accessorNotes: accessorNotesIn($),
    seeAlso: seeAlsoIn($),
    availability: cleanText(text("availabilitySection")),
    values: kind === "Enumeration" ? readValues($) : [],
  };
}
