import { load, type CheerioAPI } from "cheerio";
import type { AnyNode, Element } from "domhandler";

/** Turns the HTML of the help pages into the markdown the corpus holds. */

const SKIPPED = new Set(["script", "style", "form", "xml", "img", "input", "colgroup", "col"]);
const BLOCKS = new Set([
  "address", "blockquote", "center", "dd", "div", "dl", "dt", "fieldset", "h1", "h2", "h3", "h4", "h5", "h6", "hr",
  "p", "section", "article", "main",
]);

function isElement(node: AnyNode): node is Element {
  return node.type === "tag";
}

/** Collapses whitespace. A no-break space is just a space here: the pages are full of stray ones. */
export function cleanText(text: string): string {
  return text.replace(/[\s\u00a0\u200b]+/g, " ").trim();
}

function escapeCell(text: string): string {
  return text.replace(/^(?:- |\d+\. )/, "").replace(/\n+(?:- |\d+\. )?/g, "; ").replace(/([:;,.]) *; /g, "$1 ").replaceAll("|", "\\|").trim();
}

class Converter {
  private readonly blocks: string[] = [];
  private inline = "";

  constructor(private readonly $: CheerioAPI) {}

  private flush(): void {
    const text = this.inline
      .split("\n")
      .map((line) => cleanText(line))
      .join("\n")
      .replace(/ +([,;:.)])(?=\s|$|[,;:.)])/g, "$1")
      .replace(/\( +/g, "(")
      .trim();
    this.inline = "";
    if (text) {
      // XML shown as text would vanish as markup. One page lost its first "<".
      this.blocks.push(/^<?\?xml\b/.test(text) ? `\`\`\`\n${text.replace(/^<?/, "<")}\n\`\`\`` : text);
    }
  }

  private nested(nodes: readonly AnyNode[]): string {
    const converter = new Converter(this.$);
    nodes.forEach((node) => converter.visit(node));
    return converter.finish();
  }

  private list(element: Element): string {
    let position = Number(element.attribs.start ?? 1);
    const lines: string[] = [];
    for (const child of element.children) {
      if (!isElement(child)) {
        // Text between items belongs to the item before.
        const text = child.type === "text" ? cleanText(child.data) : "";
        if (text) {
          lines.push(lines.length > 0 ? `  ${text}` : text);
        }
        continue;
      }
      const isNestedList = child.name === "ul" || child.name === "ol";
      const text = isNestedList ? this.list(child) : this.nested(child.children);
      if (!text) {
        continue;
      }
      if (isNestedList) {
        lines.push(text.replace(/^/gm, "  "));
        continue;
      }
      const marker = element.name === "ol" ? `${position}. ` : "- ";
      position += 1;
      lines.push(marker + text.replace(/\n{2,}/g, "\n").replace(/\n/g, `\n${" ".repeat(marker.length)}`));
    }
    return lines.join("\n");
  }

  private table(element: Element): string {
    const rows = this.$(element)
      .find("tr")
      .toArray()
      // Rows of a table inside a cell belong to that cell.
      .filter((row) => this.$(row).closest("table").get(0) === element)
      .map((row) =>
        row.children
          .filter((cell): cell is Element => isElement(cell) && (cell.name === "td" || cell.name === "th"))
          .map((cell) => ({
            text: this.nested(cell.children),
            isHeading: cell.name === "th",
            span: Math.min(Number(cell.attribs.colspan ?? 1) || 1, 12),
          })),
      )
      .filter((row) => row.some(({ text }) => text !== ""));
    const width = Math.max(0, ...rows.map((row) => row.reduce((sum, { span }) => sum + span, 0)));
    // One column, or a single cell, is layout and not a table.
    if (width <= 1 || rows.length === 1) {
      return rows.flatMap((row) => row.map(({ text }) => text)).filter(Boolean).join("\n\n");
    }
    const lines = rows.map((row) => {
      const cells = row.flatMap(({ text, span }) => [escapeCell(text), ...Array.from({ length: span - 1 }, () => "")]);
      return `| ${[...cells, ...Array.from({ length: width - cells.length }, () => "")].join(" | ")} |`;
    });
    const rule = `|${"---|".repeat(width)}`;
    return [lines[0], rule, ...lines.slice(1)].join("\n");
  }

  visit(node: AnyNode): void {
    if (node.type === "text") {
      this.inline += node.data.replace(/[\s\u00a0]+/g, " ");
      return;
    }
    if (!isElement(node)) {
      return;
    }
    const { name } = node;
    if (SKIPPED.has(name)) {
      return;
    }
    if (name === "br") {
      this.inline += "\n";
    } else if (name === "pre") {
      this.flush();
      const code = this.$(node).text().replaceAll("\u00a0", " ").replace(/\r/g, "").trimEnd();
      if (code.trim()) {
        const block = `\`\`\`\n${code.replace(/^\n+/, "")}\n\`\`\``;
        const previous = this.blocks.at(-1);
        // Listings come in several elements with nothing in between.
        if (previous?.startsWith("```")) {
          this.blocks.splice(-1, 1, `${previous.slice(0, -3)}\n${block.slice(4)}`);
        } else {
          this.blocks.push(block);
        }
      }
    } else if (name === "ul" || name === "ol") {
      this.flush();
      const list = this.list(node);
      if (list) {
        // A list belongs to the line that introduces it.
        const intro = this.blocks.at(-1);
        this.blocks.push(list);
        if (intro?.endsWith(":") && !intro.startsWith("```")) {
          this.blocks.splice(-2, 2, `${intro}\n${list}`);
        }
      }
    } else if (name === "table") {
      this.flush();
      const table = this.table(node);
      if (table) {
        this.blocks.push(table);
      }
    } else if (name === "sup" || (name === "span" && /vertical-align:\s*super/i.test(node.attribs.style ?? ""))) {
      const text = cleanText(this.$(node).text());
      this.inline += text ? `^${text}` : "";
    } else if (BLOCKS.has(name)) {
      this.flush();
      const level = /^h([2-6])$/.exec(name)?.[1];
      node.children.forEach((child) => this.visit(child));
      if (level && this.inline.trim()) {
        const heading = cleanText(this.inline);
        this.inline = "";
        this.blocks.push(`### ${heading}`);
      }
      this.flush();
    } else {
      node.children.forEach((child) => this.visit(child));
    }
  }

  finish(): string {
    this.flush();
    return this.blocks.join("\n\n").trim();
  }
}

/** The text of `nodes` as markdown: paragraphs, lists, tables and code. Links become their text. */
export function toMarkdown($: CheerioAPI, nodes: readonly AnyNode[]): string {
  const converter = new Converter($);
  nodes.forEach((node) => converter.visit(node));
  return converter.finish();
}

const SYMBOLS: Record<string, string> = { degree: "°", "en dash": "–", "em dash": "—" };

/** Parses a page, with the markup of the authoring tool that browsers don't know turned into text. */
export function parse(html: string): CheerioAPI {
  return load(
    html
      .replace(/<symbol name="([^"]*)"[^>]*>/gi, (_tag, name: string) => SYMBOLS[name.toLowerCase()] ?? "")
      .replace(/<\/symbol>/gi, "")
      // `sa[3&cd;`: a closing bracket that was mistaken for an entity.
      .replace(/&(?:amp;)?cd;/g, "]"),
  );
}
