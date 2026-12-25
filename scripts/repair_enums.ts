import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { asRecord, getString, resolve_data_root } from "../server/util";

/**
 * Repairs enum pages (markdown and JSON) that were damaged when the help pages
 * were converted, or whose published numbers are wrong:
 *
 * 1. `0x2000; Opens ...` was read as the value `0` with the description `x2000; Opens ...`.
 * 2. `10 or 0x10` contradicts itself. The hexadecimal number is the right one: checked
 *    against the type library, it always is.
 * 3. Separators between value and description (`=`, `;`, `:`) were left on the description.
 * 4. The description `3D contact` was read as the value `3` with the description `D contact`.
 * 5. Numbers in `enum_corrections.json` differ from the ones in the SOLIDWORKS type library
 *    (`SolidWorks.Interop.swconst.dll`), which is what macros and add-ins actually use.
 *
 * Running it again changes nothing. Run `bun run build:indexes` afterwards.
 */

export interface EnumEntry {
  member: string;
  value: string;
  description: string;
}

/** Enum -> member -> [value in the documentation, value in the type library]. */
type Corrections = Record<string, Record<string, [string, string]>>;

const CORRECTIONS = JSON.parse(
  fs.readFileSync(new URL("./enum_corrections.json", import.meta.url), "utf8"),
) as Corrections;

export function repairEntry(enumName: string, entry: EnumEntry): EnumEntry {
  let { value, description } = entry;

  const truncated = value === "0" ? /^x(?=[a-f]*\d)([0-9a-f]+)\b(?:\s+or\s+\d+)?/.exec(description) : null;
  const restated = /^or\s+0x([0-9a-f]+)\b/i.exec(description);
  const hex = truncated ?? restated;
  if (hex) {
    value = String(Number.parseInt(hex[1] as string, 16));
    description = description.slice(hex[0].length);
  }
  description = description.replace(/^\s*[=;:]\s*/, "").trim();

  if (value === "3" && description === "D contact") {
    value = "";
    description = "3D contact";
  }

  const correction = CORRECTIONS[enumName]?.[entry.member];
  if (correction && value === correction[0]) {
    value = correction[1];
    const reason = `The help page says ${correction[0]}; the SOLIDWORKS type library defines ${correction[1]}.`;
    description = description ? `${description.replace(/\.?$/, ".")} ${reason}` : reason;
  }
  return { member: entry.member, value, description };
}

function writeIfChanged(file: string, before: string, after: string): number {
  if (before === after) {
    return 0;
  }
  fs.writeFileSync(file, after);
  return 1;
}

/** Repairs every enum page under `root`; returns how many files changed. */
export function repairEnums(root: string): number {
  const jsonDirectory = path.join(root, "json", "swconst", "enums");
  let changed = 0;
  for (const fileName of fs.readdirSync(jsonDirectory).filter((name) => name.endsWith(".json"))) {
    const enumName = fileName.slice(0, -".json".length);
    const jsonFile = path.join(jsonDirectory, fileName);
    const json = fs.readFileSync(jsonFile, "utf8");
    const page = asRecord(JSON.parse(json));
    const entries = (Array.isArray(page.values) ? page.values : []).map((raw): EnumEntry => {
      const { member, value, description } = asRecord(raw);
      return { member: getString(member), value: getString(value), description: getString(description) };
    });
    const repaired = entries.map((entry) => repairEntry(enumName, entry));
    changed += writeIfChanged(jsonFile, json, JSON.stringify({ ...page, values: repaired }, null, 2));

    const markdownFile = path.join(root, "swconst", "enums", `${enumName}.md`);
    const markdown = fs.readFileSync(markdownFile, "utf8");
    let updated = markdown;
    entries.forEach((entry, index) => {
      const row = ({ member, value, description }: EnumEntry): string =>
        `| \`${member}\` | ${value} | ${description} |`;
      updated = updated.replace(row(entry), () => row(repaired[index] as EnumEntry));
    });
    changed += writeIfChanged(markdownFile, markdown, updated);
  }
  return changed;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const changed = repairEnums(resolve_data_root(process.env.SW_API_DATA_ROOT));
  process.stdout.write(`${changed} files changed\n`);
}
