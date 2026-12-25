import { asRecord, getString, isExamplePage, tidySignature } from "./util";

/**
 * Turns corpus pages into what readers see. The help pages were converted one
 * HTML element per line, so links and emphasis break sentences apart, and every
 * page starts with front matter that repeats its body. Pages are cleaned up
 * here, on the way out, and stay as converted on disk.
 */

const HELP_BASE = "https://help.solidworks.com/2025/english/api/";
const EXAMPLE_PAGE_BASE = `${HELP_BASE}sldworksapi/`;

/** Where an example's help page (`Save_File_Example_VB.htm`) is published. */
export function exampleUrl(page: string): string {
  return EXAMPLE_PAGE_BASE + encodeURI(page);
}

/** Where a member, interface or enum page is published. Guides have no single page of their own. */
export function helpUrl(doc: { id?: unknown; type?: unknown; docset?: unknown }): string | undefined {
  const docset = getString(doc.docset);
  const assembly = docset === "sldworksapi" ? "sldworks" : docset;
  if (doc.type === "pattern" || (assembly !== "sldworks" && assembly !== "swconst")) {
    return undefined;
  }
  const namespace = `SolidWorks.Interop.${assembly}`;
  return `${HELP_BASE}${docset}/${namespace}~${namespace}.${getString(doc.id).replace(".", "~")}.html`;
}

/** A line holding nothing but an API name, which in the source was a link inside a sentence or a list item. */
const NAME_ONLY_RE = /^(?:[ID][A-Z]\w+(?:(?:::|\.)\w+)?|sw\w+(?:\.\w+)?)$/;
/** A field or parameter name on a line of its own (`startPt[3]`), as in descriptions of returned arrays. */
const FIELD_ONLY_RE = /^[a-z]+(?:[A-Z]\w*(?:\[\d+\])?|\[\d+\])$/;
/** Words that can't end a sentence, so whatever follows belongs to it. */
const DANGLING_RE =
  /(?:,|\b(?:a|an|and|are|as|at|by|call|calling|for|from|if|in|into|is|of|on|only|or|see|set|than|that|the|to|use|using|when|with|your))$/i;

/** Whether `line`, which starts in lowercase, carries on where `current` stopped. */
function continuesSentence(line: string, current: string, inSentence: boolean): boolean {
  return inSentence && /^[a-z(]/.test(line) && !FIELD_ONLY_RE.test(line) && !/[.:;!?]$/.test(current);
}

const ENTITIES: Record<string, string> = { amp: "&", gt: ">", lt: "<", nbsp: " ", quot: '"' };

export function decodeEntities(text: string): string {
  return text.replace(/&(amp|gt|lt|nbsp|quot);/g, (_entity, name: string) => ENTITIES[name] ?? "");
}

/**
 * Puts sentences that were split at links back on one line. Only ever changes
 * whitespace and HTML entities, and keeps lists (lines after one ending in a
 * colon) as lists.
 */
export function joinProse(text: string): string {
  const joined: string[] = [];
  let previous = "";
  let inList = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    const current = joined.at(-1);
    if (current === undefined || !line || !previous) {
      joined.push(line);
      inList = false;
    } else if (/^[,;:)\].]/.test(line)) {
      joined[joined.length - 1] = current + line;
    } else if (
      DANGLING_RE.test(current) ||
      continuesSentence(line, current, !inList || NAME_ONLY_RE.test(previous)) ||
      (NAME_ONLY_RE.test(line) && !NAME_ONLY_RE.test(current) && !inList && !/[.:;!?)]$/.test(current))
    ) {
      joined[joined.length - 1] = `${current} ${line}`;
    } else {
      inList = inList || current.endsWith(":");
      joined.push(line);
    }
    previous = line;
  }
  return decodeEntities(joined.join("\n"))
    .replace(/\( +/g, "(")
    .replace(/ +([,;)])/g, "$1")
    .replace(/ +\.(?=\s|$)/g, ".")
    .trim();
}

/** Applies `edit` to the text outside fenced code blocks. */
function outsideCode(markdown: string, edit: (text: string) => string): string {
  return markdown
    .split(/(^```[\s\S]*?^```[ \t]*$)/m)
    .map((part) => (part.startsWith("```") ? part : edit(part)))
    .join("");
}

/** Example entries with their address, without the ones that merely link to another API page. */
function linkExamples(section: string): string {
  return section.replace(/^- (.*) \(([^()]*)\)[ \t]*\n?/gm, (entry, title: string, href: string) => {
    if (isExamplePage(href)) {
      return `- [${title}](${exampleUrl(href)})\n`;
    }
    return /^[\w-]+:\/\//.test(href) ? "" : entry;
  });
}

/** Rewrites the sections of a page (`## Remarks`, ...) one by one; ones left empty are dropped. */
function mapSections(markdown: string, edit: (heading: string, body: string) => string): string {
  const [intro = "", ...sections] = markdown.split(/^(?=## )/m);
  return [
    edit("", intro),
    ...sections.map((section) => {
      const end = section.indexOf("\n");
      const heading = (end < 0 ? section : section.slice(0, end)).trim();
      const body = edit(heading.slice(3), end < 0 ? "" : section.slice(end + 1)).trim();
      return body ? `${heading}\n\n${body}` : "";
    }),
  ]
    .map((section) => section.trim())
    .filter(Boolean)
    .join("\n\n");
}

export function stripFrontMatter(markdown: string): string {
  return markdown.replace(/^---\n[\s\S]*?\n---\n+/, "");
}

/** A member, interface, enum or guide page as shown to readers. */
export function renderPage(source: string): string {
  const markdown = stripFrontMatter(source.replace(/\r\n/g, "\n"));
  if (!/^# /.test(markdown)) {
    return `${tidySignatureBlock(markdown).trim()}\n`;
  }
  const page = mapSections(markdown, (heading, body) => {
    switch (heading) {
      case "Signature":
        return tidySignatureBlock(`## Signature\n\n${body}`).slice("## Signature\n\n".length);
      case "Return Value":
        // The converter's placeholder. The signature has the type, and void members return nothing.
        return body.trim() === "Unknown." ? "" : joinProse(body);
      case "Parameters":
        return body.trim() === "None." ? "" : body.replace(/^(- `[^`]+` \([^\n]*\)):[ \t]*$/gm, "$1").replace(/\( +| +(?=[,;)])/g, (gap) => gap.trim());
      case "Examples":
        return linkExamples(`${body.trim()}\n`);
      case "":
      case "Remarks":
        return outsideCode(body, joinProseBlocks);
      default:
        return body;
    }
  });
  return `${page}\n`;
}

/** `joinProse` for text that also holds headings and lists of its own, which stay as they are. */
function joinProseBlocks(text: string): string {
  return text
    .split(/((?:^|\n)(?:#|- |\|)[^\n]*)/)
    .map((part) => (/^\n?(?:#|- |\|)/.test(part) ? part : part.replace(/\S[\s\S]*\S|\S/, (prose) => joinProse(prose))))
    .join("");
}

/** A member page with its signature on one line. */
function tidySignatureBlock(content: string): string {
  return content.replace(
    /(## Signature\n+```\w*\n)([\s\S]*?)(\n```)/,
    (_match, open: string, signature: string, close: string) => open + tidySignature(signature) + close,
  );
}

/** The JSON twin of a page: cleaned-up text, and front matter reduced to what the body doesn't say. */
export function renderJsonPage(page: Record<string, unknown>): Record<string, unknown> {
  const { frontmatter, signature, description, remarks, returns, parameters, examples, ...rest } = page;
  const { type, deprecated, categories, returns: returnType } = asRecord(frontmatter);
  return {
    ...(typeof type === "string" ? { type } : {}),
    ...(typeof deprecated === "boolean" ? { obsolete: deprecated } : {}),
    ...rest,
    ...(typeof description === "string" ? { description: joinProse(description) } : {}),
    ...(typeof signature === "string" ? { signature: tidySignature(signature) } : {}),
    ...(typeof returnType === "string" ? { return_type: returnType } : {}),
    ...(typeof returns === "string" ? { returns: joinProse(returns) } : {}),
    ...(Array.isArray(parameters)
      ? {
          parameters: parameters.map(asRecord).map((parameter) => ({
            ...parameter,
            description: joinProse(getString(parameter.description)),
          })),
        }
      : {}),
    ...(typeof remarks === "string" ? { remarks: joinProse(remarks) } : {}),
    ...(Array.isArray(examples) ? { examples: describeExamples(examples) } : {}),
    ...(Array.isArray(categories) ? { categories } : {}),
  };
}

/**
 * A member page's examples, each with the address of its help page and its code
 * when we have it. Entries that are really links to other API pages are left out.
 */
export function describeExamples(examples: readonly unknown[]): Array<Record<string, unknown>> {
  return examples.flatMap((entry) => {
    const { href, code_blocks: code, ...rest } = asRecord(entry);
    const hasCode = Array.isArray(code) && code.length > 0;
    const isPage = isExamplePage(href);
    if (typeof href === "string" && !isPage && !hasCode) {
      return [];
    }
    return [{ ...rest, ...(isPage ? { url: exampleUrl(href) } : {}), ...(hasCode ? { code_blocks: code } : {}) }];
  });
}
