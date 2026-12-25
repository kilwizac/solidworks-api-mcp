import corrections from "./enum_corrections.json" with { type: "json" };

/**
 * Enum numbers as the help states them, tidied up where it gets them wrong:
 *
 * 1. `10 or 0x10` contradicts itself. The hexadecimal number is the right one: checked
 *    against the type library, it always is.
 * 2. Numbers in `enum_corrections.json` differ from the ones in the SOLIDWORKS type library
 *    (`SolidWorks.Interop.swconst.dll`), which is what macros and add-ins actually use.
 */

export interface EnumEntry {
  member: string;
  value: string;
  description: string;
}

/** Enum -> member -> [value in the documentation, value in the type library]. */
const CORRECTIONS = corrections as unknown as Record<string, Record<string, [string, string]>>;

/** Splits a description that starts with the member's number: `0x2000; Opens ...`, `10 or 0x10`, `3 = Foo`. */
export function readEnumEntry(enumName: string, member: string, text: string): EnumEntry {
  const [found = "", hex, alternative, first, restated] =
    /^(?:0x([0-9a-f]+)\b(?:\s+or\s+(\d+)\b)?|(-?\d+)\b(?!\.\d)(?:\s+or\s+0x([0-9a-f]+)(?![0-9a-f]))?)/i.exec(text) ?? [];
  const digits = hex ?? restated;
  const decimal = first ?? alternative;
  let value = digits !== undefined ? String(Number.parseInt(digits, 16)) : (decimal ?? "");
  let description = text.slice(found.length).replace(/^\s*[=;:,]\s*/, "").trim();

  const correction = CORRECTIONS[enumName]?.[member];
  const isCorrected = correction !== undefined && value === correction[0];
  if (isCorrected || (decimal !== undefined && decimal !== value)) {
    const published = isCorrected ? correction[0] : found;
    value = isCorrected ? correction[1] : value;
    const reason = `The help page says ${published}; the SOLIDWORKS type library defines ${value}.`;
    description = description ? `${description.replace(/\.?$/, ".")} ${reason}` : reason;
  }
  return { member, value, description };
}

/**
 * Many pages describe every member as "See Remarks", where a table holds the details, such as
 * the string `SelectByID2` takes for each `swSelectType_e`. Puts each row with its member.
 */
export function describeFromTable(entries: readonly EnumEntry[], remarks: string): EnumEntry[] {
  const rows = remarks
    .split("\n")
    .filter((line) => line.startsWith("| "))
    .map((line) => line.slice(2, -2).split(/ (?<!\\)\| /).map((cell) => cell.trim().replaceAll("\\|", "|")));
  const members = new Set(entries.map(({ member }) => member.toLowerCase()));
  const nameOf = (row: readonly string[]): string => /^\w+/.exec(row[0] ?? "")?.[0].toLowerCase() ?? "";
  const header = rows.find((row) => !members.has(nameOf(row)) && row.length > 1);
  const details = new Map<string, string>();
  for (const row of rows.filter((cells) => members.has(nameOf(cells)))) {
    const text = row
      .slice(1)
      .flatMap((cell, index) => {
        const label = (header?.[index + 1] ?? "").replaceAll(";", "");
        return cell ? [label ? `${label}: ${cell}` : cell] : [];
      })
      .join("; ");
    if (text && !details.has(nameOf(row))) {
      details.set(nameOf(row), text);
    }
  }
  return entries.map((entry) => {
    const found = details.get(entry.member.toLowerCase());
    return found && /^(?:see remarks\.?)?$/i.test(entry.description) ? { ...entry, description: found } : entry;
  });
}
