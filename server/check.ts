import { suggestNames } from "./suggest";

/**
 * Checks code against the documentation: unknown members and constants, obsolete
 * calls and wrong argument counts. It reads the code without compiling it, so it
 * only reports what it can tell for certain from declarations, casts and the
 * documented return types, and lists the objects whose type it could not work out.
 */

export const CODE_LANGUAGES = ["vba", "vbnet", "csharp", "cpp", "python"] as const;
export type CodeLanguage = (typeof CODE_LANGUAGES)[number];

export interface ApiMember {
  /** `IModelDocExtension.SelectByID2` */
  id: string;
  name: string;
  isProperty: boolean;
  parameters: number;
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
  isEvent(name: string): boolean;
  enumeration(name: string): string | undefined;
  enumNames(): string[];
  enumMembers(enumName: string): string[];
  /** Enums with a member of this name, with the documented spelling. */
  constant(name: string): Array<{ enum: string; member: string }>;
  constantNames(): string[];
}

export interface CodeIssue {
  line: number;
  kind: "unknown_member" | "unknown_constant" | "unknown_type" | "obsolete" | "not_available" | "argument_count" | "case";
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
}

interface TypeInfo {
  /** Undefined for something that isn't a SOLIDWORKS object. */
  name: string | undefined;
  /** Declared as this interface, as opposed to inferred for a late-bound variable. */
  declared: boolean;
}

const MAX_SUGGESTIONS = 3;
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
const FOREIGN: TypeInfo = { name: undefined, declared: true };

/** Turns a release ("2022 SP3", "2001Plus") into a number that sorts by age; a bare year is its first release. */
export function releaseNumber(release: string): number | undefined {
  const [, year, plus, pack = "0"] =
    /^\s*(?:SOLIDWORKS\s*)?((?:19|20)\d\d)\s*(Plus)?(?:\s*SP\s*(\d+(?:\.\d+)?))?\s*$/i.exec(release) ?? [];
  return year === undefined ? undefined : Number(year) * 100 + (plus ? 50 : 0) + Number(pack);
}

export function detectLanguage(code: string): CodeLanguage {
  if (/^\s*#include\b|\bCCom(?:QI)?Ptr\s*<|\w->\w|\bHRESULT\b/m.test(code)) {
    return "cpp";
  }
  if (/^\s*(?:Imports\s|Try\s*$|End Try\b)|\b(?:DirectCast|CType)\s*\(|\bDim\s[^\n']*=/im.test(code) && /\bDim\b|\bEnd Sub\b/i.test(code)) {
    return "vbnet";
  }
  if (/^\s*(?:Dim|Set|Option Explicit|(?:Public |Private )?(?:Sub|Function)|End (?:Sub|Function|If|With)|Call)\b/im.test(code) && !/;\s*$/m.test(code)) {
    return "vba";
  }
  if (/^\s*(?:def \w+\(.*:\s*$|import \w+|from [\w.]+ import )/m.test(code)) {
    return "python";
  }
  return /;\s*(?:$|\/\/)|^\s*using\s/m.test(code) ? "csharp" : /^\s*\w+\s*=\s*[\w.]+\(.*\)\s*$/m.test(code) && /#|None|True/.test(code) ? "python" : "vba";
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

/** The position after the bracket closing the one at `open`. */
function closing(text: string, open: number): number {
  let depth = 0;
  for (let index = open; index < text.length; index += 1) {
    const char = text[index] as string;
    if ("([{".includes(char)) {
      depth += 1;
    } else if (")]}".includes(char) && (depth -= 1) === 0) {
      return index + 1;
    }
  }
  return text.length;
}

function countArguments(list: string): number {
  if (list.trim() === "") {
    return 0;
  }
  let depth = 0;
  let count = 1;
  for (const char of list) {
    if ("([{".includes(char)) {
      depth += 1;
    } else if (")]}".includes(char)) {
      depth -= 1;
    } else if (char === "," && depth === 0) {
      count += 1;
    }
  }
  return count;
}

class CodeChecker {
  private readonly text: string;
  private readonly isVb: boolean;
  private readonly endsAtNewline: boolean;
  private readonly lineStarts: number[];
  private readonly variables = new Map<string, Array<{ at: number; type: TypeInfo }>>();
  private readonly issues = new Map<string, CodeIssue>();
  private readonly unresolved = new Map<string, Set<string>>();
  private readonly checked = { members: new Set<number>(), constants: new Set<number>() };

  constructor(
    private readonly code: string,
    private readonly language: CodeLanguage,
    private readonly api: ApiLookup,
    /** The oldest release the code must run on (see releaseNumber). */
    private readonly version: number | undefined,
  ) {
    this.text = maskCode(code, language);
    this.isVb = language === "vba" || language === "vbnet";
    this.endsAtNewline = this.isVb || language === "python";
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

  private setType(name: string, at: number, type: TypeInfo): void {
    const known = this.variables.get(this.key(name)) ?? [];
    known.push({ at, type });
    known.sort((left, right) => left.at - right.at);
    this.variables.set(this.key(name), known);
  }

  /** The type of a variable as of the last declaration or assignment before `at`. */
  private typeOf(name: string, at: number): TypeInfo | undefined {
    const known = this.variables.get(this.key(name));
    return (known?.findLast((entry) => entry.at <= at) ?? known?.[0])?.type;
  }

  /** The interface a type written in code names, or FOREIGN. Reports SOLIDWORKS types that don't exist. */
  private declaredType(written: string, at: number): TypeInfo {
    const name = this.api.interface(written);
    if (!name) {
      const [, prefix, bare = ""] = /^((?:SolidWorks\.Interop\.)?sldworks)\.(\w+)$/i.exec(written) ?? [];
      if (prefix && !this.api.enumeration(bare)) {
        const near = suggestNames(bare.replace(/^I(?=[A-Z])/, ""), this.api.interfaceNames(), MAX_SUGGESTIONS);
        this.report(at, {
          kind: "unknown_type",
          symbol: written,
          message: `The documentation has no interface called '${bare}'.`,
          ...(near.length > 0 ? { suggestions: near } : {}),
        });
      }
      return FOREIGN;
    }
    const { obsolete, supersededBy } = this.api.interfaceStatus(name);
    if (obsolete) {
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
        const { name = "", type = "" } = groups ?? {};
        const at = index + (order === "type first" ? 0 : name.length);
        // `Dim x As Object` says nothing; an assignment may.
        if (!/^(?:object|variant|dynamic|var|auto|return|new|else|case|throw|goto|await|using|namespace|in|out|ref|is|as)$/i.test(type)) {
          this.setType(name, at, this.declaredType(type, index));
        } else if (!/^(?:return|new|else|case|throw|goto|await|using|namespace|in|out|ref|is|as)$/i.test(type)) {
          this.setType(name, at, { name: undefined, declared: false });
        }
      }
    };
    if (this.isVb) {
      declare(/\b(?<name>[A-Za-z]\w*)(?:\([^()\n]*\))?\s+As\s+(?:New\s+)?(?<type>[A-Za-z][\w.]*)/gi, "name first");
    } else if (this.language === "python") {
      declare(/\b(?<name>[A-Za-z_]\w*)\s*:\s*(?<type>[A-Za-z_][\w.]*)(?=\s*[=,)\n])/g, "name first");
      declare(/\b(?<name>[A-Za-z_]\w*)\s*=\s*(?:\w+\.)*(?<type>I[A-Z]\w*)\s*\(/g, "name first");
    } else {
      declare(
        /(?<![\w.])(?:CCom(?:QI)?Ptr\s*<\s*)?(?<type>[A-Za-z_][\w.]*)(?:\s*>|\s*\*+|\[\]|\?|<[\w.<>, []\]*>)?\s+[*&]?(?<name>[A-Za-z_]\w*)\s*(?=[=;,)]|\bin\b)/g,
        "type first",
      );
    }
  }

  /** Walks through every expression, in order, so assignments are known by the time they matter. */
  private readCode(): void {
    const withs: Array<TypeInfo | undefined> = [];
    const token = /\bEnd\s+With\b|\bWith\s+(?=[A-Za-z(])|\(\s*\(\s*(?=[A-Za-z_][\w.]*(?:\[\])?\s*\))|\.\s*[A-Za-z_]\w*|\.?\d[\w.]*|[A-Za-z_]\w*/gi;
    let pending: { name: string; at: number } | undefined;
    const statementEnd = this.endsAtNewline ? "\n" : ";";
    let match: RegExpExecArray | null;
    while ((match = token.exec(this.text)) !== null) {
      const [found] = match;
      const at = match.index;
      if (this.isVb && /^End\s/i.test(found)) {
        withs.pop();
      } else if (this.isVb && /^With\s/i.test(found)) {
        withs.push(this.chain(at + found.length)?.type);
      } else if (found.startsWith("(")) {
        // ((IFeature)expression).Member
        const cast = /[A-Za-z_][\w.]*/.exec(found + this.text.slice(at + found.length)) as RegExpExecArray;
        const end = closing(this.text, at);
        if (/^\s*[.[]/.test(this.text.slice(end, end + 20))) {
          this.follow(this.declaredType(cast[0], at), end, `(${cast[0]})`, this.isStatementStart(at));
        }
      } else if (found.startsWith(".")) {
        // A dot that begins an expression refers to the enclosing With block.
        if (this.isVb && withs.length > 0 && !/[\w)\]"]/.test(this.text[at - 1] ?? "")) {
          this.follow(withs.at(-1), at, "With", this.isStatementStart(at));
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
    const known = this.typeOf(target.name, target.at);
    if (known?.declared) {
      return;
    }
    // (IFoo)expression, expression as IFoo, or DirectCast(expression, IFoo)
    const separator = this.endsAtNewline ? "\n" : ";";
    const statement = this.text.slice(target.at, at + 400).split(separator)[0] ?? "";
    const cast =
      /=\s*\(\s*([A-Za-z_][\w.]*)\s*\)\s*[\w(]/.exec(statement)?.[1] ??
      /\bas\s+([A-Za-z_][\w.]*)\s*$/.exec(statement)?.[1] ??
      /=\s*(?:DirectCast|CType|TryCast)\s*\([\s\S]*,\s*([\w.]+)\s*\)\s*$/i.exec(statement)?.[1];
    // CreateObject("SldWorks.Application") and its counterparts in other languages.
    if (!cast && /\bSldWorks\.Application\b/i.test(this.code.slice(target.at, target.at + statement.length))) {
      this.setType(target.name, target.at + 1, this.application());
    } else if (cast && this.api.interface(cast)) {
      this.setType(target.name, target.at + 1, this.declaredType(cast, target.at));
    } else if (cast || !chain) {
      this.setType(target.name, target.at + 1, { name: undefined, declared: false });
    } else {
      this.setType(target.name, target.at + 1, { name: chain.type?.name, declared: false });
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
    if (/^sw[A-Z0-9]/.test(name) && !this.variables.has(this.key(name)) && this.constant(name, start, end, next)) {
      return { type: FOREIGN };
    }
    const isStatement = this.isStatementStart(start);
    const vba = /^application$/i.test(name) ? /^\s*\.\s*SldWorks\b/i.exec(this.text.slice(end, end + 30)) : null;
    if (vba) {
      return { type: this.follow(this.application(), end + vba[0].length, "Application.SldWorks", isStatement) };
    }
    const known = this.typeOf(name, start);
    const isKnown = known !== undefined && (known.name !== undefined || known.declared);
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
      const member = (this.endsAtNewline ? /^[^\S\n]*\.[^\S\n]*([A-Za-z_]\w*)/ : /^\s*\.\s*([A-Za-z_]\w*)/).exec(rest);
      if (member) {
        const name = member[1] as string;
        const end = at + member[0].length;
        const nameAt = end - name.length;
        const call = this.argumentsAt(end, isStatement);
        type = this.member(type, name, nameAt, path, call.count, call.style);
        path = `${path}.${name}`;
        at = call.end;
        if (call.style === "statement") {
          return type;
        }
        continue;
      }
      const index = /^\s*[([]/.exec(rest);
      if (index && !(this.isVb && /^\s/.test(rest))) {
        // An element of an array, or the result of calling a function.
        at = closing(this.text, at + index[0].length - 1);
        continue;
      }
      return type;
    }
  }

  private argumentsAt(
    end: number,
    isStatement: boolean,
  ): { count: number | undefined; style: "call" | "index" | "statement" | "none"; end: number } {
    const after = this.text.slice(end, end + 400);
    const open = /^[ \t]*([([])/.exec(after);
    const lineEnd = (): number => {
      let position = end;
      while (position < this.text.length && !"\n:".includes(this.text[position] as string)) {
        position = "([".includes(this.text[position] as string) ? closing(this.text, position) : position + 1;
      }
      // `Name:=value` isn't the end of a statement.
      return position;
    };
    if (open) {
      const start = end + open[0].length - 1;
      const stop = closing(this.text, start);
      if (!(this.isVb && isStatement && /^[ \t]*,/.test(this.text.slice(stop, stop + 20)))) {
        return {
          count: countArguments(this.text.slice(start + 1, stop - 1)),
          style: open[1] === "(" ? "call" : "index",
          end: stop,
        };
      }
    }
    if (this.isVb && isStatement && /^[ \t]+["\w(\-+,]/.test(after) && !/^[ \t]+(?:Then|And|Or|Is|To|Step|Else)\b/i.test(after)) {
      const stop = lineEnd();
      const list = this.text.slice(end, stop);
      // An operator first means this is the left side of an expression, not a call.
      if (!/^\s*[-+]\s/.test(list)) {
        return { count: /:=?$/.test(this.text.slice(stop, stop + 2)) && this.text[stop + 1] === "=" ? undefined : countArguments(list), style: "statement", end };
      }
    }
    return { count: undefined, style: "none", end };
  }

  private member(
    receiver: TypeInfo | undefined,
    written: string,
    at: number,
    object: string,
    count: number | undefined,
    style: "call" | "index" | "statement" | "none",
  ): TypeInfo | undefined {
    if (!receiver?.name) {
      if (!receiver?.declared) {
        this.withoutType(written, at, object);
      }
      return receiver?.declared ? FOREIGN : undefined;
    }
    const type = receiver.name;
    // C# spells the accessors of properties with parameters get_X and set_X.
    const accessor = /^([gs]et|put)_(\w+)$/.exec(written);
    const found = this.api.member(type, written) ?? (accessor ? this.api.member(type, accessor[2] as string) : undefined);
    if (!found) {
      return this.unknownMember(receiver, written, at);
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
    this.checkCount(found, at, count, style, accessor?.[1]);
    const next = found.returns ?? found.describedReturns;
    if (!next) {
      return FOREIGN;
    }
    return { name: next, declared: found.returns !== undefined && receiver.declared };
  }

  private reportObsolete(member: ApiMember, at: number): void {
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

  private checkCount(
    member: ApiMember,
    at: number,
    count: number | undefined,
    style: "call" | "index" | "statement" | "none",
    accessor: string | undefined,
  ): void {
    // C++ passes the result as one more argument, and leaves it out with smart pointers.
    if (this.language === "cpp") {
      return;
    }
    const expected = member.parameters + (accessor === "set" || accessor === "put" ? 1 : 0);
    if (count === undefined) {
      const isMissing = this.isVb && style === "none" && expected > 0 && !/\bAddressOf\b/i.test(this.text);
      if (!isMissing) {
        return;
      }
    } else if (
      count === expected ||
      // X(0) may index the array a member without parameters returns.
      (this.isVb && member.parameters === 0) ||
      (style === "index" && !member.isProperty) ||
      // Python leaves out arguments that are only passed back.
      (this.language === "python" && count < expected)
    ) {
      return;
    }
    this.report(at, {
      kind: "argument_count",
      symbol: member.id,
      message: `${member.id} takes ${expected} argument${expected === 1 ? "" : "s"}, not ${count ?? 0}.`,
    });
  }

  private unknownMember(receiver: TypeInfo, written: string, at: number): TypeInfo | undefined {
    const type = receiver.name as string;
    const isCollection = !receiver.declared && COLLECTION_MEMBERS.has(written.toLowerCase());
    if (isCollection || COMMON_MEMBERS.has(written.toLowerCase()) || this.api.isEvent(written)) {
      return FOREIGN;
    }
    const declaredOn = this.api.declaredOn(written);
    // A late-bound ModelDoc2 also has the members of the part, assembly or drawing it really is.
    if (!receiver.declared && declaredOn.length > 0) {
      const owner = declaredOn.length === 1 ? this.api.member(declaredOn[0] as string, written) : undefined;
      if (owner) {
        this.checked.members.add(at);
        if (owner.obsolete) {
          this.reportObsolete(owner, at);
        }
      }
      return undefined;
    }
    this.checked.members.add(at);
    const near = suggestNames(written, this.api.memberNames(type), MAX_SUGGESTIONS);
    this.report(at, {
      kind: "unknown_member",
      symbol: `${type}.${written}`,
      message: `The documentation of ${type} has no member called '${written}'.`,
      ...(near.length > 0 ? { suggestions: near } : {}),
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
    if (written.length > 6 && members.length > 0 && members.every(({ obsolete }) => obsolete)) {
      this.report(at, {
        kind: "obsolete",
        symbol: written,
        message: `${members.map(({ id }) => id).slice(0, MAX_SUGGESTIONS).join(", ")} ${members.length > 1 ? "are" : "is"} obsolete.`,
        use: [...new Set(members.flatMap(({ supersededBy }) => supersededBy))].slice(0, MAX_SUGGESTIONS),
      });
      return;
    }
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
        const near = suggestNames(member, names, MAX_SUGGESTIONS);
        this.report(start, {
          kind: "unknown_constant",
          symbol: `${enumName}.${member}`,
          message: `The documentation of ${enumName} has no member called '${member}'.`,
          ...(elsewhere.length > 0
            ? { use: elsewhere.map((found) => `${found.enum}.${found.member}`).slice(0, MAX_SUGGESTIONS) }
            : near.length > 0
              ? { suggestions: near }
              : {}),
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
    if (this.api.constant(name).length > 0) {
      this.checked.constants.add(start);
      return true;
    }
    const isEnumType = /_e$/.test(name);
    // Without a declaration, swFeat is far more likely a variable from elsewhere than a constant.
    if (!isEnumType && (next === "." || next === "(" || !/_|[A-Z]{3}/.test(name.slice(2)))) {
      return false;
    }
    this.checked.constants.add(start);
    const near = suggestNames(name, isEnumType ? this.api.enumNames() : this.api.constantNames(), MAX_SUGGESTIONS);
    this.report(start, {
      kind: "unknown_constant",
      symbol: name,
      message: `The documentation has no ${isEnumType ? "enum" : "constant"} called '${name}'.`,
      ...(near.length > 0 ? { suggestions: near } : {}),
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
