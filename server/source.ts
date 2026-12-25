/** Reads the text of a macro: its language, what is code in it, and where its brackets and procedures end. */

export const CODE_LANGUAGES = ["vba", "vbnet", "csharp", "cpp", "python"] as const;
export type CodeLanguage = (typeof CODE_LANGUAGES)[number];

export function isVisualBasic(language: CodeLanguage): boolean {
  return language === "vba" || language === "vbnet";
}

/** A stretch of code, from `start` up to but not including `end`. */
export interface Scope {
  start: number;
  end: number;
}

/** Lines that only Visual Basic code has. */
const VB_LINE_RE =
  /^[ \t]*(?:Option Explicit\b|Dim[ \t]+\w|Set[ \t]+\w+[ \t]*=|End (?:Sub|Function|If|With|Property)\b|(?:(?:Public|Private)[ \t]+)?(?:Sub|Function)[ \t]+\w+[ \t]*\()/im;

export function detectLanguage(code: string): CodeLanguage {
  if (VB_LINE_RE.test(code)) {
    return /^[ \t]*(?:Imports[ \t]|Try[ \t]*\r?$|End Try\b)|\b(?:DirectCast|CType)[ \t]*\(|\bDim[ \t][^\n':]*=/im.test(code) ? "vbnet" : "vba";
  }
  // What comments and strings say doesn't tell the language.
  const bare = code.replace(
    /"(?:[^"\\\n]|\\.)*"|\/\/[^\n]*|\/\*[\s\S]*?\*\/|#(?!include\b|import\b|define\b|pragma\b|if|else\b|endif\b)[^\n]*/g,
    (text) => (text.startsWith('"') ? '""' : ""),
  );
  if (/^[ \t]*#include\b|\bCCom(?:QI)?Ptr[ \t]*<|\w->\w|\bHRESULT\b/m.test(bare)) {
    return "cpp";
  }
  if (/^[ \t]*(?:(?:Sub|Function)[ \t]+\w|Call[ \t]+\w)/im.test(bare) && !/;[ \t]*\r?$/m.test(bare)) {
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
  const isVb = isVisualBasic(language);
  const pattern = isVb
    ? /"(?:[^"\n]|"")*"?|'[^\n]*|(?<=^|[\n:])[ \t]*Rem\b[^\n]*/gi
    : language === "python"
      ? /"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?|#[^\n]*/g
      : /"""[\s\S]*?(?:"""|$)|\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|\$?@\$?"(?:[^"]|"")*"?|"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?/g;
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
export function matchBrackets(text: string): Map<number, number> {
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

/** The type arguments in `List<IFeature>`. */
export const GENERIC = "<(?:[^<>;(){}=]|<(?:[^<>;(){}=]|<[^<>;(){}=]*>)*>)*>";

/** Procedures in Visual Basic and Python. The other languages have brackets around every scope. */
export function readProcedures(text: string, language: CodeLanguage): Scope[] {
  const procedures: Scope[] = [];
  if (isVisualBasic(language)) {
    const line = /^[ \t]*(?:(?:End[ \t]+(Sub|Function|Property)\b)|(?:(?:Public|Private|Friend|Protected|Static|Shared|Overrides|Overridable|Async)[ \t]+)*(?:Sub|Function|Property)[ \t]+\w)/gim;
    let start: number | undefined;
    for (const { index, 0: found, 1: end } of text.matchAll(line)) {
      if (end && start !== undefined) {
        procedures.push({ start, end: index + found.length });
        start = undefined;
      } else if (!end) {
        start = index;
      }
    }
    if (start !== undefined) {
      procedures.push({ start, end: text.length });
    }
  } else if (language === "python") {
    const open: Array<{ start: number; indent: number }> = [];
    for (const { index, 1: indent = "", 2: definition } of text.matchAll(/^([ \t]*)(?:(def)\b|\S)/gm)) {
      while (open.length > 0 && indent.length <= (open.at(-1) as { indent: number }).indent) {
        procedures.push({ start: (open.pop() as { start: number }).start, end: index });
      }
      if (definition) {
        open.push({ start: index, indent: indent.length });
      }
    }
    procedures.push(...open.map(({ start }) => ({ start, end: text.length })));
  }
  return procedures.sort((left, right) => left.start - right.start);
}

/** Names the code gives a meaning itself, by declaring, assigning or defining them. */
export function readOwnNames(text: string, language: CodeLanguage): Set<string> {
  const isVb = isVisualBasic(language);
  const patterns = isVb
    ? [
        /\bConst[ \t]+(\w+)/gi,
        /\b(?:Sub|Function|Enum|Property(?:[ \t]+(?:Get|Let|Set))?)[ \t]+(\w+)/gi,
        /(?:^|[\n:])[ \t]*(?:(?:Set|Let)[ \t]+)?(\w+)[ \t]*=/gi,
        /\b(?:For(?:[ \t]+Each)?|ByVal|ByRef|Optional)[ \t]+(\w+)/gi,
      ]
    : [/\b(\w+)[ \t]*(?:[-+*/|&]|\/\/)?=(?!=)/g, /\b(?:enum|class|def|struct|for|as|#define)[ \t]+(\w+)/g];
  const names = patterns.flatMap((pattern) => Array.from(text.matchAll(pattern), ([, name = ""]) => name));
  const lists = isVb
    ? [/^[ \t]*(?:Dim|Private|Public|Static|Global|ReDim(?:[ \t]+Preserve)?)[ \t]+([^\n]*)/gim, /\bEnum[ \t]+\w+([\s\S]*?)\bEnd[ \t]+Enum\b/gi, /\b(?:Sub|Function)[ \t]+\w+[ \t]*\(([^)\n]*)\)/gi]
    : [/\benum\b[^{;]*\{([^}]*)\}/g, /^[ \t]*([\w \t,()]*,[\w \t,()]*)=(?!=)/gm, /\bdef[ \t]+\w+\(([^)]*)\)/g, /\bfor[ \t]+([\w \t,()]+?)[ \t]+in\b/g];
  for (const pattern of lists) {
    for (const [, list = ""] of text.matchAll(pattern)) {
      names.push(...Array.from(list.matchAll(/(?:^|[,\n(])[ \t]*(\w+)/g), ([, name = ""]) => name));
    }
  }
  return new Set(names.map((name) => isVb ? name.toLowerCase() : name));
}
