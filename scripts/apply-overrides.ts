/**
 * Applies the hand written override files on top of the generated
 * dictionaries. Run with: bun run scripts/apply-overrides
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { LOCALES } from "../src/i18n/locales";

const DICT_DIR = path.join(process.cwd(), "src/i18n/dictionaries");
const OVERRIDE_DIR = path.join(process.cwd(), "src/i18n/overrides");

async function main() {
  for (const locale of LOCALES) {
    if (locale.code === "en") continue;
    const overridePath = path.join(OVERRIDE_DIR, `${locale.code}.json`);
    let overrides: Record<string, string> = {};
    try {
      overrides = JSON.parse(await readFile(overridePath, "utf-8"));
    } catch {
      continue;
    }
    const dictPath = path.join(DICT_DIR, `${locale.code}.json`);
    const dict = JSON.parse(await readFile(dictPath, "utf-8"));
    let applied = 0;
    for (const [key, value] of Object.entries(overrides)) {
      if (key in dict) {
        dict[key] = value;
        applied++;
      }
    }
    await writeFile(dictPath, JSON.stringify(dict, null, 2), "utf-8");
    console.log(`${locale.code}: applied ${applied}/${Object.keys(overrides).length} overrides`);
  }
}

main();
