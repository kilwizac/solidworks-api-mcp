import { suggestNames } from "./suggest";

/**
 * Checks code against the documentation: unknown members and constants, obsolete
 * calls and wrong argument counts. It reads the code without compiling it, so it
 * only reports what it can tell for certain from declarations, casts and the
 * documented return types, and lists the objects whose type it could not work out.
 */

export const CODE_LANGUAGES = ["vba", "vbnet", "csharp", "cpp", "python"] as const;
export type CodeLanguage = (typeof CODE_LANGUAGES)[number];

export type ParameterMode = "in" | "ref" | "out";

export interface ApiMember {
  /** `IModelDocExtension.SelectByID2` */
  id: string;
  name: string;
  isProperty: boolean;
  /** How each parameter is passed. */
  parameters: ParameterMode[];
  obsolete: boolean;
  supersededBy: string[];
  /** The release that introduced it, such as "2024 SP1", where the documentation tells. */
  since?: string | undefined;
  /** The interface the signature names as its type. */
  returns?: string | undefined;
  /** The interface the page describes where the signature only says System.Object. */
  describedReturns?: string | undefined;
}

/** What the checker needs to know about the API. Names are matched in any capitalization. */
export interface ApiLookup {
  interface(name: string): string | undefined;
  interfaceStatus(name: string): { obsolete: boolean; supersededBy: string[] };
  member(interfaceName: string, name: string): ApiMember | undefined;
  memberNames(interfaceName: string): string[];
  interfaceNames(): string[];
  declaredOn(name: string): string[];
  /** Interfaces whose objects raise an event of this name. */
  eventSources(name: string): string[];
  /** Delegates such as DPartDocEvents_FileSaveNotifyEventHandler. */
  eventHandlers(): string[];
  enumeration(name: string): string | undefined;
  enumNames(): string[];
  enumMembers(enumName: string): string[];
  /** Enums with a member of this name, with the documented spelling. */
  constant(name: string): Array<{ enum: string; member: string }>;
  constantNames(): string[];
}

export interface CodeIssue {
  line: number;
  kind: "unknown_member" | "unknown_constant" | "unknown_type" | "obsolete" | "not_available" | "argument_count" | "argument_modifier" | "not_a_method" | "case";
  symbol: string;
  message: string;
  use?: string[];
  suggestions?: string[];
  declared_on?: string[];
}

export interface CodeReport {
  language: CodeLanguage;
  issues: CodeIssue[];
  checked: { members: number; constants: number };
  /** Objects whose type can't be told from the code, with the members called on them. */
  unresolved: Array<{ object: string; members: string[] }>;
  /** Names that look like constants, but are neither documented nor defined in the code. */
  unrecognized: string[];
}

interface TypeInfo {
  /** Undefined for something that isn't a SOLIDWORKS object. */
  name: string | undefined;
  /** Declared as this interface, as opposed to inferred for a late-bound variable. */
  declared: boolean;
  /** An array or list of such objects. */
  isCollection?: boolean;
}

/** A variable's type from a position on, within the procedure or block it belongs to. */
interface Declaration {
  at: number;
  type: TypeInfo;
  scope: Scope;
}

interface Scope {
  start: number;
  end: number;
}

type CallStyle = "call" | "index" | "statement" | "none";

/** The arguments of a call. `list` holds where each begins and ends; it is undefined when they can't be told apart. */
interface Call {
  list: Scope[] | undefined;
  style: CallStyle;
  end: number;
}

const MAX_SUGGESTIONS = 3;
/** How much of a long chain of members (`a.b.c`) is repeated in the report. */
const MAX_PATH_CHARS = 200;
/** Looking for similar names is slow; code with more issues than this has other problems than typos. */
const MAX_ISSUES_WITH_SUGGESTIONS = 50;
const NAMESPACE_WORDS = new Set(["solidworks", "interop", "sldworks", "swconst", "swpublished", "swcommands", "swdimxpert", "swmotionstudy"]);
/** Members every .NET, COM or Python object has. */
const COMMON_MEMBERS = new Set(["tostring", "equals", "gethashcode", "queryinterface", "release", "addref", "_oleobj_"]);
/** Members of the arrays and lists that late-bound objects may come in. */
const COLLECTION_MEMBERS = new Set([
  "length", "count", "getlength", "getupperbound", "getlowerbound", "getvalue", "cast", "oftype", "select", "where",
  "any", "all", "first", "last", "tolist", "toarray", "add", "append", "foreach", "clone", "copyto",
]);
/** Words that may come before a bracket or a dot without being the object it belongs to. */
const KEYWORDS = new Set([
  "and", "andalso", "as", "await", "call", "case", "delete", "do", "each", "else", "elseif", "elif", "exit", "for",
  "foreach", "if", "in", "is", "let", "lock", "loop", "mod", "new", "not", "or", "orelse", "out", "ref", "return",
  "set", "sizeof", "step", "switch", "then", "throw", "to", "typeof", "until", "using", "wend", "when", "while", "xor",
]);
/** Members of the smart pointers C++ code holds objects in. */
const SMART_POINTER_MEMBERS = new Set([
  "advise", "attach", "cocreateinstance", "copyto", "createinstance", "detach", "getactiveobject", "getinterfaceptr", "isequalobject", "p",
]);
/** .NET classes with members that share their name with a SOLIDWORKS one. */
const DOTNET_CLASSES = new Set([
  "activator", "array", "console", "convert", "debug", "directory", "enumerable", "environment", "file", "marshal", "math", "messagebox",
  "path", "string", "system", "trace", "type",
]);
/** What a late-bound IModelDoc2 may be besides. */
const MODEL_INTERFACES = new Set(["IPartDoc", "IAssemblyDoc", "IDrawingDoc", "IModelDoc"]);
const FOREIGN: TypeInfo = { name: undefined, declared: true };
const EVERYWHERE: Scope = { start: 0, end: Number.POSITIVE_INFINITY };

/** Turns a release ("2022 SP3", "2001Plus") into a number that sorts by age; a bare year is its first release. */
export function releaseNumber(release: string): number | undefined {
  const [, year, plus, pack = "0"] =
    /^\s*(?:SOLIDWORKS\s*)?((?:19|20)\d\d)\s*(Plus)?(?:\s*SP\s*(\d+(?:\.\d+)?))?\s*$/i.exec(release) ?? [];
  return year === undefined ? undefined : Number(year) * 100 + (plus ? 50 : 0) + Number(pack);
}

/** Lines that only Visual Basic code has. */
const VB_LINE_RE =
  /^[ \t]*(?:Option Explicit\b|Dim[ \t]+\w|Set[ \t]+\w+[ \t]*=|End (?:Sub|Function|If|With|Property)\b|(?:(?:Public|Private)[ \t]+)?(?:Sub|Function)[ \t]+\w+[ \t]*\()/im;

export function detectLanguage(code: string): CodeLanguage {
  if (VB_LINE_RE.test(code)) {
    return /^[ \t]*(?:Imports[ \t]|Try[ \t]*\r?$|End Try\b)|\b(?:DirectCast|CType)[ \t]*\(|\bDim[ \t][^\n']*=/im.test(code) ? "vbnet" : "vba";
  }
  // What comments and strings say doesn't tell the language.
  const bare = code.replace(
    /"(?:[^"\\\n]|\\.)*"|\/\/[^\n]*|\/\*[\s\S]*?\*\/|#(?!include\b|import\b|define\b|pragma\b|if|else\b|endif\b)[^\n]*/g,
    (text) => (text.startsWith('"') ? '""' : ""),
  );
  if (/^[ \t]*#include\b|\bCCom(?:QI)?Ptr[ \t]*<|\w->\w|\bHRESULT\b/m.test(bare)) {
    return "cpp";
  }
  if (/^[ \t]*(?:Sub|Function|Call)\b/im.test(bare) && !/;[ \t]*\r?$/m.test(bare)) {
    return "vba";
  }
  if (/^[ \t]*(?:def \w+\(.*:[ \t]*\r?$|import \w+|from [\w.]+ import )/m.test(bare)) {
    return "python";
  }
  if (/;[ \t]*\r?$|^[ \t]*using[ \t]/m.test(bare)) {
    return "csharp";
  }
  return /^[ \t]*\w+[ \t]*=[ \t]*[\w.]+\(.*\)[ \t]*\r?$/m.test(bare) && /#|None|True/.test(code) ? "python" : "vba";
}

/** Blanks out comments and the contents of strings, keeping every character's position. */
export function maskCode(code: string, language: CodeLanguage): string {
  const isVb = language === "vba" || language === "vbnet";
  const pattern = isVb
    ? /"(?:[^"\n]|"")*"?|'[^\n]*|(?<=^|[\n:])[ \t]*Rem\b[^\n]*/gi
    : language === "python"
      ? /"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?|#[^\n]*/g
      : /\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|\$?@\$?"(?:[^"]|"")*"?|"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?/g;
  let masked = code.replace(pattern, (text) => {
    const quote = /^\$?@?\$?(["'])/.exec(text);
    const isString = quote && !(isVb && text.startsWith("'"));
    const blank = text.replace(/[^\n]/g, " ");
    // A string stays visible as an argument, `""`, without its contents.
    return isString && text.length > 1 ? `"${blank.slice(1, -1)}"` : isString ? '"' : blank;
  });
  if (isVb) {
    masked = masked.replace(/ _[ \t]*\r?\n/g, (text) => " ".repeat(text.length));
  }
  return language === "cpp" ? masked.replaceAll("->", ". ") : masked;
}

/** Where each opening bracket is closed: the position after it, or the end of the text. */
function matchBrackets(text: string): Map<number, number> {
  const ends = new Map<number, number>();
  const open: number[] = [];
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index] as string;
    if (char === "(" || char === "[" || char === "{") {
      open.push(index);
      ends.set(index, text.length);
    } else if ((char === ")" || char === "]" || char === "}") && open.length > 0) {
      ends.set(open.pop() as number, index + 1);
    }
  }
  return ends;
}

/** An array or list type: `IFeature[]`, `List<IFeature>`. */
const GENERIC = "<(?:[^<>;(){}=]|<(?:[^<>;(){}=]|<[^<>;(){}=]*>)*>)*>";

class CodeChecker {
  private readonly code: string;
  private readonly text: string;
  private readonly isVb: boolean;
  private readonly endsAtNewline: boolean;
  private readonly lineStarts: number[];
  private readonly brackets: ReadonlyMap<number, number>;
  /** Positions of the opening brackets, in order. */
  private readonly opened: number[];
  private readonly procedures: Scope[];
  private readonly variables = new Map<string, Declaration[]>();
  /** Names the code gives a meaning itself, by assigning or defining them. */
  private readonly own: ReadonlySet<string>;
  private readonly unrecognized = new Set<string>();
  /** Names used like an object somewhere: `swFeat.Name`, `For Each swFeat`. */
  private readonly objects: ReadonlySet<string>;
  /** Whether enum members may stand without their enum (C#). */
  private readonly usesStatic: boolean;
  private readonly issues = new Map<string, CodeIssue>();
  private readonly unresolved = new Map<string, Set<string>>();
  private readonly checked = { members: new Set<number>(), constants: new Set<number>() };

  constructor(
    code: string,
    private readonly language: CodeLanguage,
    private readonly api: ApiLookup,
    /** The oldest release the code must run on (see releaseNumber). */
    private readonly version: number | undefined,
  ) {
    // Code copied from a web page has other spaces than a compiler accepts.
    this.code = code.replace(/[\u00a0\u2002-\u200a\u202f\u3000]/g, " ");
    this.text = maskCode(this.code, language);
    this.isVb = language === "vba" || language === "vbnet";
    this.endsAtNewline = this.isVb || language === "python";
    this.brackets = matchBrackets(this.text);
    this.opened = [...this.brackets.keys()];
    this.procedures = this.readProcedures();
    this.own = this.readOwnNames();
    this.objects = new Set(
      Array.from(this.text.matchAll(/\b(?:Each\s+(sw\w+)|(sw\w+)\s*[.(:])/gi), ([, each, object = ""]) => (each ?? object).toLowerCase()),
    );
    this.usesStatic = /\busing\s+static\b/.test(this.text);
    this.lineStarts = [0, ...Array.from(code.matchAll(/\n/g), ({ index }) => index + 1)];
  }

  run(): CodeReport {
    this.readDeclarations();
    this.readCode();
    return {
      language: this.language,
      issues: [...this.issues.values()].sort((left, right) => left.line - right.line),
      checked: { members: this.checked.members.size, constants: this.checked.constants.size },
      unresolved: Array.from(this.unresolved, ([object, members]) => ({ object, members: [...members] })),
      unrecognized: [...this.unrecognized],
    };
  }

  private key(name: string): string {
    return this.isVb ? name.toLowerCase() : name;
  }

  private line(position: number): number {
    let low = 0;
    let high = this.lineStarts.length - 1;
    while (low < high) {
      const middle = Math.ceil((low + high) / 2);
      if ((this.lineStarts[middle] as number) <= position) {
        low = middle;
      } else {
        high = middle - 1;
      }
    }
    return low + 1;
  }

  private report(position: number, issue: Omit<CodeIssue, "line">): void {
    const line = this.line(position);
    const key = `${line}\n${issue.kind}\n${issue.symbol}`;
    if (!this.issues.has(key)) {
      this.issues.set(key, { line, ...issue });
    }
  }

  /** Procedures in Visual Basic and Python. The other languages have brackets around every scope. */
  private readProcedures(): Scope[] {
    const found: Scope[] = [];
    if (this.isVb) {
      const line = /^[ \t]*(?:(?:End[ \t]+(Sub|Function|Property)\b)|(?:(?:Public|Private|Friend|Protected|Static|Shared|Overrides|Overridable|Async)[ \t]+)*(?:Sub|Function|Property)[ \t]+\w)/gim;
      let start: number | undefined;
      for (const { index, 0: text, 1: end } of this.text.matchAll(line)) {
        if (end && start !== undefined) {
          found.push({ start, end: index + text.length });
          start = undefined;
        } else if (!end) {
          start = index;
        }
      }
      if (start !== undefined) {
        found.push({ start, end: this.text.length });
      }
    } else if (this.language === "python") {
      const open: Array<{ start: number; indent: number }> = [];
      let last = 0;
      for (const { index, 0: text, 1: indent = "", 2: definition } of this.text.matchAll(/^([ \t]*)(?:(def)\b|\S)/gm)) {
        while (open.length > 0 && indent.length <= (open.at(-1) as { indent: number }).indent) {
          found.push({ start: (open.pop() as { start: number }).start, end: index });
        }
        if (definition) {
          open.push({ start: index, indent: indent.length });
        }
        last = index + text.length;
      }
      found.push(...open.map(({ start }) => ({ start, end: Math.max(last, this.text.length) })));
    }
    return found.sort((left, right) => left.start - right.start);
  }

  private readOwnNames(): Set<string> {
    const patterns = this.isVb
      ? [
          /\bConst[ \t]+(\w+)/gi,
          /\b(?:Sub|Function|Enum|Property(?:[ \t]+(?:Get|Let|Set))?)[ \t]+(\w+)/gi,
          /(?:^|[\n:])[ \t]*(?:(?:Set|Let)[ \t]+)?(\w+)[ \t]*=/gi,
        ]
      : [/\b(\w+)[ \t]*(?:[-+*/|&]|\/\/)?=(?!=)/g, /\b(?:enum|class|def|struct|for|as|#define)[ \t]+(\w+)/g];
    const names = patterns.flatMap((pattern) => Array.from(this.text.matchAll(pattern), ([, name = ""]) => name));
    const lists = this.isVb
      ? [/^[ \t]*(?:Dim|Private|Public|Static|Global|ReDim(?:[ \t]+Preserve)?)[ \t]+([^\n]*)/gim, /\bEnum[ \t]+\w+([\s\S]*?)\bEnd[ \t]+Enum\b/gi]
      : [/\benum\b[^{;]*\{([^}]*)\}/g, /^[ \t]*([\w \t,()]*,[\w \t,()]*)=(?!=)/gm, /\bdef[ \t]+\w+\(([^)]*)\)/g, /\bfor[ \t]+([\w \t,()]+?)[ \t]+in\b/g];
    for (const pattern of lists) {
      for (const [, list = ""] of this.text.matchAll(pattern)) {
        names.push(...Array.from(list.matchAll(/(?:^|[,\n(])[ \t]*(\w+)/g), ([, name = ""]) => name));
      }
    }
    return new Set(names.map((name) => this.key(name)));
  }

  /** The brackets or procedure a declaration at `at` is limited to. */
  private scopeOf(at: number): Scope {
    if (this.endsAtNewline) {
      return this.procedures.findLast(({ start, end }) => start <= at && at < end) ?? EVERYWHERE;
    }
    let low = 0;
    let high = this.opened.length;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if ((this.opened[middle] as number) < at) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }
    for (let index = low - 1; index >= 0; index -= 1) {
      const start = this.opened[index] as number;
      const end = this.brackets.get(start) as number;
      if (end <= at) {
        continue;
      }
      if (this.text[start] === "{") {
        return { start, end };
      }
      // Parameters, and variables of a loop, belong to the block that follows.
      const block = this.text[start] === "(" ? /^\s*(?:=>\s*)?\{/.exec(this.text.slice(end, end + 200)) : null;
      if (block) {
        return { start, end: this.brackets.get(end + block[0].length - 1) as number };
      }
    }
    return EVERYWHERE;
  }

  private setType(name: string, at: number, type: TypeInfo, scope: Scope): void {
    const known = this.variables.get(this.key(name)) ?? [];
    known.push({ at, type, scope });
    if (known.length > 1 && (known.at(-2) as Declaration).at > at) {
      known.sort((left, right) => left.at - right.at);
    }
    this.variables.set(this.key(name), known);
  }

  /** What is known of a variable at `at`: the last declaration or assignment before it, in the innermost scope. */
  private declarationOf(name: string, at: number): Declaration | undefined {
    let best: Declaration | undefined;
    for (const entry of this.variables.get(this.key(name)) ?? []) {
      if (entry.scope.start > at || at >= entry.scope.end) {
        continue;
      }
      const isInner = best === undefined || entry.scope.start > best.scope.start;
      if (isInner || (entry.scope.start === best?.scope.start && entry.at <= at)) {
        best = entry;
      }
    }
    return best;
  }

  private typeOf(name: string, at: number): TypeInfo | undefined {
    return this.declarationOf(name, at)?.type;
  }

  private suggest(name: string, names: string[]): { suggestions?: string[] } {
    const near = this.issues.size < MAX_ISSUES_WITH_SUGGESTIONS ? suggestNames(name, names, MAX_SUGGESTIONS) : [];
    return near.length > 0 ? { suggestions: near } : {};
  }

  /** The interface a type written in code names, or FOREIGN. Reports SOLIDWORKS types that don't exist. */
  private declaredType(written: string, at: number): TypeInfo {
    const name = this.api.interface(written);
    if (!name) {
      const [, prefix, bare = ""] = /^((?:SolidWorks\.Interop\.)?sldworks)\.(\w+)$/i.exec(written) ?? [];
      if (prefix && !this.api.enumeration(bare)) {
        this.report(at, {
          kind: "unknown_type",
          symbol: written,
          message: `The documentation has no interface called '${bare}'.`,
          ...this.suggest(bare.replace(/^I(?=[A-Z])/, ""), this.api.interfaceNames()),
        });
      }
      return FOREIGN;
    }
    const { obsolete, supersededBy } = this.api.interfaceStatus(name);
    if (obsolete && this.isOutdated(supersededBy)) {
      this.report(at, {
        kind: "obsolete",
        symbol: name,
        message: `${name} is obsolete.`,
        ...(supersededBy.length > 0 ? { use: supersededBy } : {}),
      });
    }
    return { name, declared: true };
  }

  private readDeclarations(): void {
    const declare = (pattern: RegExp, order: "type first" | "name first"): void => {
      for (const { index, groups } of this.text.matchAll(pattern)) {
        const { name = "", type: plain = "", pointee, list = "", array = "", pointer, generic = "" } = groups ?? {};
        const written = pointee ?? plain;
        const at = index + (order === "type first" ? 0 : name.length);
        const scope = this.scopeOf(index);
        // List<IFeature> is a list of IFeature; what is in a Dictionary depends on how it is used.
        const element = generic && !pointer ? /^<\s*([\w.]+)\s*>$/.exec(generic)?.[1] : undefined;
        const type = element && this.api.interface(element) ? element : written;
        const isCollection = /[[(]/.test(array) || type !== written || (this.isVb && /^\([\d\sTo,]*\)$/i.test(list));
        // `Dim x As Object` says nothing; an assignment may.
        if (!/^(?:object|variant|dynamic|var|auto|return|new|else|case|throw|goto|await|using|namespace|in|out|ref|is|as)$/i.test(type)) {
          const declared = generic && !pointer && type === written ? FOREIGN : this.declaredType(type, index);
          this.setType(name, at, isCollection && declared.name ? { ...declared, isCollection } : declared, scope);
        } else if (!/^(?:return|new|else|case|throw|goto|await|using|namespace|in|out|ref|is|as)$/i.test(type)) {
          this.setType(name, at, { name: undefined, declared: false }, scope);
        }
      }
    };
    if (this.isVb) {
      // The parameters of a function are declarations too, so they are only looked at, not consumed.
      declare(
        /\b(?<name>[A-Za-z]\w*)(?=(?<list>\((?:[^()\n]|\([^()\n]*\))*\))?[ \t]+As[ \t]+(?:New[ \t]+)?(?<type>[A-Za-z][\w.]*)(?<array>\([ \t,]*\))?)/gi,
        "name first",
      );
    } else if (this.language === "python") {
      declare(/\b(?<name>[A-Za-z_]\w*)[ \t]*:[ \t]*(?<type>[A-Za-z_][\w.]*)(?=[ \t]*[=,)\n])/g, "name first");
      declare(/\b(?<name>[A-Za-z_]\w*)[ \t]*=[ \t]*(?:\w+\.)*(?<type>I[A-Z]\w*)[ \t]*\(/g, "name first");
    } else {
      declare(
        new RegExp(
          "(?<![\\w.<])(?:(?<pointer>CCom(?:QI)?Ptr)\\s*<\\s*(?<pointee>[A-Za-z_][\\w.]*)\\s*>|" +
            `(?<type>[A-Za-z_][\\w.]*)(?<generic>${GENERIC})?(?:\\s*\\*+)?)(?<array>(?:\\?|\\[[\\],\\s]*)*)` +
            "\\s+[*&]?(?<name>[A-Za-z_]\\w*)\\s*(?=[=;,)]|\\bin\\b)",
          "g",
        ),
        "type first",
      );
    }
  }

  /** Walks through every expression, in order, so assignments are known by the time they matter. */
  private readCode(): void {
    const withs: Array<{ type: TypeInfo | undefined; from: number }> = [];
    const token = /\bEnd\s+With\b|\bWith\s+(?=[A-Za-z(.])|\(\s*\(\s*(?=[A-Za-z_][\w.]*(?:\[\])?\s*\))|\.\s*[A-Za-z_]\w*|\.?\d[\w.]*|[A-Za-z_]\w*/gi;
    let pending: { name: string; at: number } | undefined;
    const statementEnd = this.endsAtNewline ? "\n" : ";";
    let match: RegExpExecArray | null;
    while ((match = token.exec(this.text)) !== null) {
      const [found] = match;
      const at = match.index;
      if (this.isVb && /^End\s/i.test(found)) {
        withs.pop();
      } else if (this.isVb && /^With\s/i.test(found)) {
        const start = at + found.length;
        const outer = withs.at(-1)?.type;
        const type = this.text[start] === "." ? this.follow(outer, start, "With", false) : this.chain(start)?.type;
        // The rest of this line still refers to the block around it.
        const lineEnd = this.text.indexOf("\n", start);
        withs.push({ type, from: lineEnd < 0 ? this.text.length : lineEnd });
      } else if (found.startsWith("(")) {
        // ((IFeature)expression).Member
        const cast = /[A-Za-z_][\w.]*/.exec(found + this.text.slice(at + found.length)) as RegExpExecArray;
        const end = this.closing(at);
        if (/^\s*(?:[?!]\s*)?[.[]/.test(this.text.slice(end, end + 20))) {
          this.follow(this.declaredType(cast[0], at), end, `(${cast[0]})`, this.isStatementStart(at));
        }
      } else if (found.startsWith(".")) {
        // A dot that begins an expression refers to the enclosing With block.
        if (this.isVb && withs.length > 0 && !/[\w)\]"]/.test(this.text[at - 1] ?? "")) {
          this.follow(withs.findLast(({ from }) => from <= at)?.type, at, "With", this.isStatementStart(at));
        }
      } else if (/^[A-Za-z_]/.test(found) && !/[\w.]/.test(this.text[at - 1] ?? "")) {
        const assigned = this.assignment(at, found);
        if (pending && this.text.slice(pending.at, at).includes(statementEnd)) {
          pending = undefined;
        }
        if (assigned) {
          pending = { name: found, at };
        }
        const chain = this.chain(at);
        if (pending && !assigned) {
          this.assign(pending, at, chain);
        }
        if (!assigned) {
          pending = undefined;
        }
      } else {
        pending = undefined;
      }
    }
  }

  /** The position after the bracket closing the one at `open`. */
  private closing(open: number): number {
    return this.brackets.get(open) ?? this.text.length;
  }

  /** Where the arguments between `from` and `to` begin and end. */
  private splitArguments(from: number, to: number): Scope[] {
    const list: Scope[] = [];
    let start = from;
    const generic = new RegExp(`${GENERIC}(?=\\s*\\()`, "y");
    for (let index = from; index < to; index += 1) {
      const char = this.text[index] as string;
      if ("([{".includes(char)) {
        index = Math.min(this.closing(index), to) - 1;
      } else if (char === "<" && this.language === "csharp") {
        generic.lastIndex = index;
        index += Math.max((generic.exec(this.text)?.[0].length ?? 1) - 1, 0);
      } else if (char === ",") {
        list.push({ start, end: index });
        start = index + 1;
      }
    }
    let first = start;
    while (first < to && /\s/.test(this.text[first] as string)) {
      first += 1;
    }
    const isBlank = first >= to;
    if (!isBlank || (list.length > 0 && this.language !== "python")) {
      list.push({ start, end: to });
    }
    return list;
  }

  /** Whether the variable at `at` is being assigned to. */
  private assignment(at: number, name: string): boolean {
    const after = this.text.slice(at + name.length, at + name.length + 40);
    if (!/^\s*=(?![=>])/.test(after)) {
      return false;
    }
    return !this.isVb || /(?:^|[\n:]|\b(?:Set|Then|Else|Dim))[ \t]*$|\bAs\s+[\w.]+[ \t]*$/i.test(this.text.slice(Math.max(0, at - 80), at));
  }

  private assign(
    target: { name: string; at: number },
    at: number,
    chain: { type: TypeInfo | undefined } | undefined,
  ): void {
    const known = this.declarationOf(target.name, target.at);
    if (known?.type.declared) {
      return;
    }
    // A variable that isn't declared belongs to the procedure that assigns it.
    const scope = known?.scope ?? this.scopeOf(target.at);
    const set = (type: TypeInfo): void => this.setType(target.name, target.at + 1, type, scope);
    // (IFoo)expression, expression as IFoo, or DirectCast(expression, IFoo)
    const separator = this.endsAtNewline ? "\n" : ";";
    const statement = this.text.slice(target.at, at + 400).split(separator)[0] ?? "";
    const cast =
      /=\s*\(\s*([A-Za-z_][\w.]*)\s*\)\s*[\w(]/.exec(statement)?.[1] ??
      /\bas\s+([A-Za-z_][\w.]*)\s*$/.exec(statement)?.[1] ??
      /=\s*(?:DirectCast|CType|TryCast)\s*\([\s\S]*,\s*([\w.]+)\s*\)\s*$/i.exec(statement)?.[1];
    // CreateObject("SldWorks.Application") and its counterparts in other languages.
    if (!cast && /\bSldWorks\.Application\b/i.test(this.code.slice(target.at, target.at + statement.length))) {
      set(this.application());
    } else if (cast && this.api.interface(cast)) {
      set(this.declaredType(cast, target.at));
    } else if (cast || !chain) {
      set({ name: undefined, declared: false });
    } else {
      set({ name: chain.type?.name, declared: false });
    }
  }

  private application(): TypeInfo {
    return { name: this.api.interface("ISldWorks"), declared: false };
  }

  private isStatementStart(at: number): boolean {
    return /(?:^|[\n:;{}]|\b(?:Then|Else))[ \t]*$/i.test(this.text.slice(Math.max(0, at - 60), at));
  }

  /** Reads the expression starting at `start`: a variable or constant and the members used on it. */
  private chain(start: number): { type: TypeInfo | undefined } | undefined {
    const name = /^[A-Za-z_]\w*/.exec(this.text.slice(start, start + 200))?.[0];
    if (!name || KEYWORDS.has(name.toLowerCase())) {
      return undefined;
    }
    const end = start + name.length;
    const next = /^\s*(\S?)/.exec(this.text.slice(end, end + 40))?.[1];
    if (NAMESPACE_WORDS.has(name.toLowerCase()) && next === ".") {
      const rest = /^\s*\.\s*/.exec(this.text.slice(end, end + 40)) as RegExpExecArray;
      return this.chain(end + rest[0].length);
    }
    if (/^sw[A-Z0-9]/.test(name) && !this.variables.has(this.key(name)) && !this.own.has(this.key(name)) && this.constant(name, start, end, next)) {
      return { type: FOREIGN };
    }
    if (/^D\w+?Events_\w+EventHandler$/.test(name) && !this.api.interface(name)) {
      this.report(start, {
        kind: "unknown_type",
        symbol: name,
        message: `The documentation has no event handler called '${name}'.`,
        ...this.suggest(name, this.api.eventHandlers().filter((handler) => handler.split("_")[0] === name.split("_")[0])),
      });
      return { type: FOREIGN };
    }
    const isStatement = this.isStatementStart(start);
    const vba = /^application$/i.test(name) ? /^\s*\.\s*SldWorks\b/i.exec(this.text.slice(end, end + 30)) : null;
    if (vba) {
      return { type: this.follow(this.application(), end + vba[0].length, "Application.SldWorks", isStatement) };
    }
    const known = this.typeOf(name, start);
    const isKnown = known !== undefined && (known.name !== undefined || known.declared);
    if (known === undefined && (this.language === "csharp" || this.language === "vbnet") && DOTNET_CLASSES.has(name.toLowerCase())) {
      return { type: this.follow(FOREIGN, end, name, isStatement) };
    }
    const type = !isKnown && /^swApp$/i.test(name) ? this.application() : known;
    return { type: this.follow(type, end, name, isStatement) };
  }

  /** Follows `.Member(...)` from an object of the given type, checking each member. */
  private follow(
    from: TypeInfo | undefined,
    position: number,
    object: string,
    isStatement: boolean,
  ): TypeInfo | undefined {
    let type = from;
    let at = position;
    let path = object;
    for (;;) {
      const rest = this.text.slice(at, at + 400);
      // Only languages that end statements with a semicolon continue one on the next line like this.
      const member = (this.endsAtNewline ? /^[^\S\n]*\.[^\S\n]*([A-Za-z_]\w*)/ : /^\s*(?:[?!]\s*)?\.\s*([A-Za-z_]\w*)/).exec(rest);
      // `Foo .Bar` passes the With block's Bar to Foo, unless the space is a continued line.
      if (member && !(this.isVb && /^\s/.test(rest) && !/\n/.test(this.code.slice(at, at + member[0].length)))) {
        const name = member[1] as string;
        const end = at + member[0].length;
        const nameAt = end - name.length;
        const call = this.argumentsAt(end, isStatement);
        type = this.member(type, name, nameAt, path, call);
        path = path.length < MAX_PATH_CHARS ? `${path}.${name}` : path;
        at = call.end;
        if (call.style === "statement") {
          return type;
        }
        continue;
      }
      const index = /^\s*(?:\?(?=\[))?[([]/.exec(rest);
      if (index && !(this.isVb && /^\s/.test(rest))) {
        // An element of an array, or the result of calling a function.
        at = this.closing(at + index[0].length - 1);
        type = type?.isCollection && type.name ? { name: type.name, declared: type.declared } : type;
        continue;
      }
      return type;
    }
  }

  private argumentsAt(end: number, isStatement: boolean): Call {
    const after = this.text.slice(end, end + 400);
    const open = /^[ \t]*([([])/.exec(after);
    if (open) {
      const start = end + open[0].length - 1;
      const stop = this.closing(start);
      // `Foo (a + b) / 2, c` is a statement whose first argument begins with a bracket.
      const isPart = this.isVb && isStatement && /^[ \t]+/.test(after) && /^[ \t]*(?:[-+*/\\^&,]|(?:And|Or|Mod)\b)/i.test(this.text.slice(stop, stop + 20));
      if (!isPart) {
        return { list: this.splitArguments(start + 1, stop - 1), style: open[1] === "(" ? "call" : "index", end: stop };
      }
    }
    // An operator first means this is the left side of an expression, not a call.
    if (
      this.isVb &&
      isStatement &&
      /^[ \t]+["\w(\-+,.&]/.test(after) &&
      !/^[ \t]+(?:(?:Then|And|Or|Is|To|Step|Else)\b|[-+&][ \t])/i.test(after)
    ) {
      let stop = end;
      while (stop < this.text.length && this.text[stop] !== "\n") {
        if (this.text[stop] === ":" && this.text[stop + 1] !== "=") {
          break;
        }
        // If a Then Foo "x" Else Foo "y"
        if (/\s/.test(this.text[stop] as string) && /^Else\b/i.test(this.text.slice(stop + 1, stop + 6))) {
          break;
        }
        stop = "([".includes(this.text[stop] as string) ? this.closing(stop) : stop + 1;
      }
      const isNamed = /\w[ \t]*:=/.test(this.text.slice(end, stop));
      return { list: isNamed ? undefined : this.splitArguments(end, stop), style: "statement", end };
    }
    return { list: undefined, style: "none", end };
  }

  private member(
    receiver: TypeInfo | undefined,
    written: string,
    at: number,
    object: string,
    call: Call,
  ): TypeInfo | undefined {
    if (!receiver?.name) {
      if (!receiver?.declared) {
        this.withoutType(written, at, object);
      }
      return receiver?.declared ? FOREIGN : undefined;
    }
    if (receiver.isCollection) {
      return FOREIGN;
    }
    const type = receiver.name;
    if (this.language === "cpp" && SMART_POINTER_MEMBERS.has(written.toLowerCase())) {
      return FOREIGN;
    }
    // C# spells the accessors of properties with parameters get_X and set_X.
    const accessor = /^([gs]et|put)_(\w+)$/.exec(written);
    const found = this.api.member(type, written) ?? (accessor ? this.api.member(type, accessor[2] as string) : undefined);
    if (!found) {
      return this.unknownMember(receiver, written, at, object);
    }
    this.checked.members.add(at);
    const bare = this.api.member(type, written) ? written : (accessor?.[2] ?? written);
    if ((this.language === "csharp" || this.language === "cpp") && bare !== found.name) {
      this.report(at, {
        kind: "case",
        symbol: `${type}.${written}`,
        message: `The member is spelled '${found.name}'; this language is case-sensitive.`,
      });
    }
    if (found.obsolete) {
      this.reportObsolete(found, at);
    }
    this.checkRelease(found, at);
    this.checkArguments(found, at, call, accessor?.[1], receiver.declared);
    const next = found.returns ?? found.describedReturns;
    if (!next) {
      return FOREIGN;
    }
    return { name: next, declared: found.returns !== undefined && receiver.declared };
  }

  /** Whether to replace something obsolete already in the release the code must run on. */
  private isOutdated(supersededBy: readonly string[]): boolean {
    const { version } = this;
    if (version === undefined || supersededBy.length === 0) {
      return true;
    }
    return supersededBy.some((id) => {
      const [owner = "", name = ""] = id.split(".");
      const introduced = releaseNumber(this.api.member(owner, name)?.since ?? "");
      return introduced === undefined || introduced <= version;
    });
  }

  private reportObsolete(member: ApiMember, at: number): void {
    if (!this.isOutdated(member.supersededBy)) {
      return;
    }
    this.report(at, {
      kind: "obsolete",
      symbol: member.id,
      message: `${member.id} is obsolete.`,
      ...(member.supersededBy.length > 0 ? { use: member.supersededBy } : {}),
    });
  }

  private checkRelease(member: ApiMember, at: number): void {
    const introduced = releaseNumber(member.since ?? "");
    if (this.version !== undefined && introduced !== undefined && introduced > this.version) {
      this.report(at, {
        kind: "not_available",
        symbol: member.id,
        message: `${member.id} was introduced in SOLIDWORKS ${member.since}.`,
      });
    }
  }

  private checkArguments(member: ApiMember, at: number, call: Call, accessor: string | undefined, isTyped: boolean): void {
    // C++ passes the result as one more argument, and leaves it out with smart pointers.
    if (this.language === "cpp") {
      return;
    }
    const { list, style } = call;
    const isCSharp = this.language === "csharp";
    if (isCSharp && isTyped && member.isProperty && style === "call" && !accessor) {
      this.report(at, {
        kind: "not_a_method",
        symbol: member.id,
        message: `${member.id} is a property: ${member.parameters.length > 0 ? `write ${member.name}[...]` : "leave out the brackets"}.`,
      });
      return;
    }
    const expected = member.parameters.length + (accessor === "set" || accessor === "put" ? 1 : 0);
    // Python leaves out arguments that are only passed back.
    const required = this.language === "python" ? member.parameters.filter((mode) => mode === "in").length : expected;
    const count = list?.length ?? 0;
    if (list === undefined) {
      const isMissing = this.isVb && style === "none" && expected > 0 && !/\bAddressOf\b/i.test(this.text);
      if (!isMissing) {
        return;
      }
    } else if (count <= expected && count >= required) {
      if (isCSharp && isTyped && style === "call") {
        this.checkModifiers(member, at, list);
      }
      return;
    } else if (
      (style === "index" && !member.isProperty) ||
      // X(0) may index the array that a member without parameters returns.
      (member.parameters.length === 0 && (style === "index" || (this.isVb && style === "call" && !/^\s*"/.test(this.text.slice(list[0]?.start, list[0]?.end)))))
    ) {
      return;
    }
    const takes = required < expected ? `${required} to ${expected}` : String(expected);
    this.report(at, {
      kind: "argument_count",
      symbol: member.id,
      message: `${member.id} takes ${takes} argument${expected === 1 ? "" : "s"}, not ${count}.`,
    });
  }

  /** C# has to say `ref` or `out` just as the interop assembly does. */
  private checkModifiers(member: ApiMember, at: number, list: readonly Scope[]): void {
    const wrong = list.flatMap(({ start, end }, index) => {
      const written = this.text.slice(start, end).trim();
      const mode = member.parameters[index];
      if (mode === undefined || /^\w+\s*:/.test(written)) {
        return [];
      }
      const given = /^(ref|out)\s/.exec(written)?.[1] ?? "in";
      return given === mode ? [] : [`${index + 1} ${mode === "in" ? `without '${given}'` : `with '${mode}'`}`];
    });
    if (wrong.length > 0) {
      this.report(at, {
        kind: "argument_modifier",
        symbol: member.id,
        message: `${member.id} takes argument ${wrong.join(", ")}.`,
      });
    }
  }

  private unknownMember(receiver: TypeInfo, written: string, at: number, object: string): TypeInfo | undefined {
    const type = receiver.name as string;
    const isCollection = !receiver.declared && COLLECTION_MEMBERS.has(written.toLowerCase());
    if (isCollection || COMMON_MEMBERS.has(written.toLowerCase())) {
      return FOREIGN;
    }
    const raisedBy = this.api.eventSources(written);
    if (raisedBy.includes(type) || (raisedBy.length > 0 && !receiver.declared)) {
      return FOREIGN;
    }
    const declaredOn = raisedBy.length > 0 ? raisedBy : this.api.declaredOn(written);
    // A late-bound ModelDoc2 also has the members of the part, assembly or drawing it really is, a
    // selected object those of a face or an edge. Only the application is nothing else.
    const mayBeOther = type === "ISldWorks" ? false : type !== "IModelDoc2" || declaredOn.some((name) => MODEL_INTERFACES.has(name));
    if (!receiver.declared && declaredOn.length > 0 && mayBeOther) {
      const owner = declaredOn.length === 1 ? this.api.member(declaredOn[0] as string, written) : undefined;
      if (owner) {
        this.checked.members.add(at);
        if (owner.obsolete) {
          this.reportObsolete(owner, at);
        }
      } else if (type !== "IModelDoc2") {
        this.addUnresolved(object, written);
      }
      return undefined;
    }
    this.checked.members.add(at);
    this.report(at, {
      kind: "unknown_member",
      symbol: `${type}.${written}`,
      message: `The documentation of ${type} has no ${raisedBy.length > 0 ? "event" : "member"} called '${written}'.`,
      ...this.suggest(written, this.api.memberNames(type)),
      ...(declaredOn.length > 0 ? { declared_on: declaredOn.slice(0, MAX_SUGGESTIONS) } : {}),
    });
    return undefined;
  }

  /** A member of an object of unknown type: only worth a word if it is a SOLIDWORKS one. */
  private withoutType(written: string, at: number, object: string): void {
    const owners = COLLECTION_MEMBERS.has(written.toLowerCase()) ? [] : this.api.declaredOn(written);
    if (owners.length === 0) {
      return;
    }
    const members = owners.flatMap((owner) => this.api.member(owner, written) ?? []);
    if (written.length > 6 && members.length > 0 && members.every(({ obsolete, supersededBy }) => obsolete && this.isOutdated(supersededBy))) {
      this.report(at, {
        kind: "obsolete",
        symbol: written,
        message: `${members.map(({ id }) => id).slice(0, MAX_SUGGESTIONS).join(", ")} ${members.length > 1 ? "are" : "is"} obsolete.`,
        use: [...new Set(members.flatMap(({ supersededBy }) => supersededBy))].slice(0, MAX_SUGGESTIONS),
      });
      return;
    }
    this.addUnresolved(object, written);
  }

  private addUnresolved(object: string, written: string): void {
    const seen = this.unresolved.get(object) ?? new Set();
    seen.add(written);
    this.unresolved.set(object, seen);
  }

  /** Checks `swSelFACES` or `swSelectType_e.swSelFACES`. False when the name isn't meant as a constant. */
  private constant(name: string, start: number, end: number, next: string | undefined): boolean {
    const enumName = /_e$/i.test(name) || next === "." ? this.api.enumeration(name) : undefined;
    if (enumName) {
      const member = /^\s*\.\s*([A-Za-z_]\w*)/.exec(this.text.slice(end, end + 200))?.[1];
      const names = this.api.enumMembers(enumName);
      if (!member || names.length === 0 || COMMON_MEMBERS.has(member.toLowerCase())) {
        return true;
      }
      this.checked.constants.add(start);
      const spelled = names.find((known) => known.toLowerCase() === member.toLowerCase());
      if (!spelled) {
        const elsewhere = this.api.constant(member);
        this.report(start, {
          kind: "unknown_constant",
          symbol: `${enumName}.${member}`,
          message: `The documentation of ${enumName} has no member called '${member}'.`,
          ...(elsewhere.length > 0
            ? { use: elsewhere.map((found) => `${found.enum}.${found.member}`).slice(0, MAX_SUGGESTIONS) }
            : this.suggest(member, names)),
        });
      } else if (spelled !== member && !this.isVb) {
        this.report(start, {
          kind: "case",
          symbol: `${enumName}.${member}`,
          message: `The member is spelled '${spelled}'; this language is case-sensitive.`,
        });
      }
      return true;
    }
    const documented = this.api.constant(name);
    if (documented.length > 0) {
      this.checked.constants.add(start);
      if (this.language === "csharp" && !this.usesStatic) {
        this.report(start, {
          kind: "unknown_constant",
          symbol: name,
          message: `C# needs the enum in front of '${name}', unless the code defines a constant of that name elsewhere.`,
          use: documented.map((found) => `${found.enum}.${found.member}`).slice(0, MAX_SUGGESTIONS),
        });
      }
      return true;
    }
    const isEnumType = /_e$/.test(name);
    // Without a declaration, swFeat is far more likely a variable from elsewhere than a constant.
    if (!isEnumType && (next === "." || next === "(" || !/_|[A-Z]{3}/.test(name.slice(2)))) {
      if (next !== "." && next !== "(" && !this.objects.has(name.toLowerCase())) {
        if (!/^swApp$/i.test(name)) {
          this.unrecognized.add(name);
        }
      }
      return false;
    }
    this.checked.constants.add(start);
    this.report(start, {
      kind: "unknown_constant",
      symbol: name,
      message: `The documentation has no ${isEnumType ? "enum" : "constant"} called '${name}'.`,
      ...this.suggest(name, isEnumType ? this.api.enumNames() : this.api.constantNames()),
    });
    return true;
  }
}

export function checkCode(
  code: string,
  api: ApiLookup,
  options: { language?: CodeLanguage | undefined; version?: string | undefined } = {},
): CodeReport {
  return new CodeChecker(code, options.language ?? detectLanguage(code), api, releaseNumber(options.version ?? "")).run();
}
