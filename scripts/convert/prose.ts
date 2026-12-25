import { load, type CheerioAPI } from "cheerio";
import type { AnyNode, Element } from "domhandler";

/** Turns the HTML of the help pages into the markdown the corpus holds. */

const SKIPPED = new Set(["script", "style", "form", "xml", "input", "colgroup", "col"]);
const BLOCKS = new Set([
  "address", "blockquote", "center", "dd", "div", "dl", "dt", "fieldset", "h1", "h2", "h3", "h4", "h5", "h6", "hr",
  "p", "pre", "section", "article", "main",
]);

function isElement(node: AnyNode): node is Element {
  return node.type === "tag";
}

/** Classes of paragraphs that each hold a line of code, unless a font or a whole sentence tells otherwise. */
const CODE_CLASS = /\b(?:apicode|codeplain)\b/i;
const TEXT_FONT = /verdana|sans-serif/i;
const SENTENCE = /^(?:[A-Za-z][^\s;=]* ){4}[^;={}]*[.:]$/;
/** The buttons and arrows around a page, as opposed to the pictures in it. */
const PAGE_CONTROLS = /(?:^|\/)dotnetimages\/|\b(?:collapse|expand|copycode\w*|drpdown\w*)\.gif$/i;
/** Letters that the Symbol font shows as something else. */
const SYMBOL_FONT: Record<string, string> = { p: "π" };

/** Collapses whitespace. A no-break space is just a space here: the pages are full of stray ones. */
export function cleanText(text: string): string {
  return text.replace(/[\s\u00a0\u200b]+/g, " ").trim();
}

/** Text of one table cell on one line; a table inside it becomes a listing. */
function escapeCell(text: string): string {
  return text
    .replace(/^```\n?/gm, "")
    .trim()
    .replace(/^\|(?:---\|)+\n?/gm, "")
    .replace(/^\| (.*) \|$/gm, (_row, cells: string) => cells.split(" | ").filter((cell) => cell.trim()).join(", "))
    .replace(/^(?:- |(?:\d+|[a-z])\. )/, "")
    .replace(/\n+(or|and)\n+/g, " $1 ")
    // A line that goes on in lowercase, or after VB's " _", was only broken to fit.
    .replace(/(?<=\w)\n(?=[a-z(])/g, " ")
    .replace(/(?<=\b(?:an?|and|by|for|in|is|of|or|the|to|with))\n(?=\w)/g, " ")
    .replace(/ _\n/g, " _ ")
    .replace(/\n+(?:- |(?:\d+|[a-z])\. )?/g, "; ")
    .replace(/([:;,.]) *; /g, "$1 ")
    .replaceAll("|", "\\|")
    .trim();
}

interface Cell {
  text: string;
  isHeading: boolean;
  span: number;
  rows: number;
}

/** The lists in an element that holds nothing else: a list itself, or an item that only sets them in. */
function sublistsOf(element: Element): Element[] {
  const isList = ({ name }: Element): boolean => name === "ul" || name === "ol";
  if (isList(element)) {
    return [element];
  }
  const content = element.children.filter(isElement);
  const hasText = element.children.some((node) => node.type === "text" && cleanText(node.data) !== "");
  return element.name === "li" && !hasText && content.every(isList) ? content : [];
}

/** A longer cell isn't repeated in the rows it spans. */
const MAX_REPEATED_CELL = 60;

class Converter {
  private readonly blocks: string[] = [];
  private inline = "";
  /** Whether the last block is made of list items without a list. */
  private isOpenList = false;
  /** Empty lines since the last line of code, for when more code follows. */
  private codeGap = 0;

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
      this.isOpenList = false;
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
    const isLettered = element.attribs.type === "a" || /lower-alpha/i.test(element.attribs.style ?? "");
    const lines: string[] = [];
    const indent = (text: string, width: number): string => text.replace(/\n{2,}/g, "\n").replace(/\n/g, `\n${" ".repeat(width)}`);
    let between: AnyNode[] = [];
    // A note between two steps isn't a step: it belongs to the one before.
    const flushBetween = (): void => {
      const text = this.nested(between);
      between = [];
      if (text) {
        lines.push(lines.length > 0 ? `  ${indent(text, 2)}` : text);
      }
    };
    for (const child of element.children) {
      const sublists = isElement(child) ? sublistsOf(child) : [];
      if (!isElement(child) || (child.name !== "li" && sublists.length === 0)) {
        between.push(child);
        continue;
      }
      flushBetween();
      if (sublists.length > 0) {
        lines.push(...sublists.map((list) => this.list(list).replace(/^/gm, "  ")).filter((text) => text.trim()));
        continue;
      }
      const text = this.nested(child.children);
      if (text) {
        position = Number(child.attribs.value) || position;
        const label = isLettered ? String.fromCharCode(96 + position) : String(position);
        const marker = element.name === "ol" ? `${label}. ` : "- ";
        position += 1;
        lines.push(marker + indent(text, marker.length));
      }
    }
    flushBetween();
    return lines.join("\n");
  }

  /** Adds lines of code, to the listing before them if nothing is in between. */
  private code(text: string, gap: number): void {
    const previous = this.blocks.at(-1);
    this.codeGap = 0;
    if (previous?.startsWith("```")) {
      this.blocks.splice(-1, 1, `${previous.slice(0, -3)}${"\n".repeat(gap)}${text}\n\`\`\``);
    } else {
      this.blocks.push(`\`\`\`\n${text}\n\`\`\``);
    }
  }

  private isCode(element: Element): boolean {
    if (SENTENCE.test(cleanText(this.$(element).text()))) {
      return false;
    }
    if (element.name === "pre" || CODE_CLASS.test(element.attribs.class ?? "")) {
      return element.name === "pre" || !TEXT_FONT.test(this.$(element).html() ?? "");
    }
    const other = this.$(element).clone();
    other.find("[style*='Courier'], [face*='Courier']").remove();
    return /courier/i.test(element.attribs.style ?? "") || (cleanText(other.text()) === "" && cleanText(this.$(element).text()) !== "");
  }

  /** A paragraph of code: its line breaks are <br>, its indentation no-break spaces. */
  private codeParagraph(element: Element): string {
    const read = (nodes: readonly AnyNode[]): string =>
      nodes
        .map((node) => {
          if (node.type === "text") {
            return node.data.replace(/[ \t\r\n]+/g, " ");
          }
          return isElement(node) ? (node.name === "br" ? "\n" : read(node.children)) : "";
        })
        .join("");
    return read(element.children)
      .split("\n")
      .map((line) => line.replace(/^ +/, "").replaceAll("\u00a0", " ").trimEnd())
      .join("\n")
      .trimEnd();
  }

  /** Gives the rows below a cell that spans several of them a cell of their own in its place. */
  private fillRowSpans(rows: Cell[][]): void {
    rows.forEach((row, index) => {
      let column = 0;
      for (const cell of row) {
        for (const below of rows.slice(index + 1, index + cell.rows)) {
          let position = 0;
          let before = 0;
          while (position < below.length && before < column) {
            before += (below[position] as Cell).span;
            position += 1;
          }
          below.splice(position, 0, { ...cell, text: cell.text.length <= MAX_REPEATED_CELL ? cell.text : "", rows: 1 });
        }
        column += cell.span;
      }
    });
  }

  private table(element: Element): string {
    const all = this.$(element)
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
            rows: Number(cell.attribs.rowspan ?? 1) || 1,
          })),
      );
    this.fillRowSpans(all);
    const rows = all.filter((row) => row.some(({ text }) => text !== ""));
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
    } else if (name === "img") {
      const file = node.attribs.src ?? "";
      if (file && !PAGE_CONTROLS.test(file)) {
        this.inline += ` [Picture on the help page: ${file.split("/").at(-1) ?? ""}] `;
      }
    } else if (name === "pre" && this.isCode(node)) {
      this.flush();
      const code = this.$(node).text().replaceAll("\u00a0", " ").replace(/\r/g, "").trimEnd();
      if (code.trim()) {
        this.code(code.replace(/^\n+/, ""), 1);
      }
    } else if (name === "p" && this.isCode(node)) {
      this.flush();
      const code = this.codeParagraph(node);
      if (code) {
        this.code(code, this.codeGap);
      } else {
        this.codeGap += 1;
      }
    } else if (/^symbol$/i.test(node.attribs.face ?? "")) {
      this.inline += this.$(node).text().replace(/\w/g, (letter) => SYMBOL_FONT[letter] ?? letter);
    } else if (name === "blockquote" && /^(?:- |\d+\. )/.test(this.inline.trim() || (this.blocks.at(-1) ?? ""))) {
      // What is set in below an item belongs to it.
      this.flush();
      const text = this.nested(node.children).replace(/\n{2,}/g, "\n").replace(/^/gm, "  ");
      if (text.trim()) {
        this.blocks.splice(-1, 1, `${this.blocks.at(-1) ?? ""}\n${text}`);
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
    } else if (name === "li") {
      this.flush();
      const item = this.nested(node.children).replace(/\n{2,}/g, "\n").replace(/\n/g, "\n  ");
      if (item && this.isOpenList) {
        this.blocks.splice(-1, 1, `${this.blocks.at(-1) ?? ""}\n- ${item}`);
      } else if (item) {
        this.blocks.push(`- ${item}`);
      }
      this.isOpenList ||= item !== "";
      return;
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

const SYMBOLS: Record<string, string> = { degree: "°", "en dash": "–", "em dash": "—", registered: "®" };

/** Parses a page, with the markup of the authoring tool that browsers don't know turned into text. */
export function parse(html: string): CheerioAPI {
  return load(
    html
      .replace(/<symbol name="([^"]*)"[^>]*>/gi, (_tag, name: string) => SYMBOLS[name.toLowerCase()] ?? "")
      .replace(/<\/symbol>/gi, "")
      // `sa[3 + sa[3&cd;`: two closing brackets that were mistaken for the end of CDATA.
      .replace(/&(?:amp;)?cd;(\]?)/g, (_text, next: string) => (next ? "]" : "]]") + next),
  );
}
