/**
 * Build-time translation script.
 *
 * 1. Extracts every English source string from the calculators registry and the
 *    shared content file.
 * 2. Translates them into every supported locale with the Google translate
 *    endpoint and writes the result to src/i18n/dictionaries/<locale>.json.
 *
 * Run with:  bun run scripts/build-i18n
 */
import { writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { CALCULATORS } from "../src/lib/calculators";
import { UI, PAGES, NOT_FOUND } from "../src/i18n/content";
import { LOCALES } from "../src/i18n/locales";

const OUT_DIR = path.join(process.cwd(), "src/i18n/dictionaries");
const BATCH_SIZE = 12;
const CONCURRENCY = 4;

const EXTRA_STRINGS = [
  "Please enter a valid height and weight",
  "The comparison date must be after the birth date",
  "Please enter a loan amount and a tenure",
  "Please enter an amount and an investment period",
  "Please enter a principal and a time period",
  "Please enter a mileage",
  "Please enter the values",
  "The calculation could not be completed",
  "Enter at least one value",
  "Height aur weight sahi daalein",
];

function collectStrings(): string[] {
  const set = new Set<string>();

  const add = (s: unknown) => {
    if (typeof s === "string" && s.trim().length > 0) set.add(s);
  };

  Object.values(UI).forEach(add);
  Object.values(NOT_FOUND).forEach(add);
  for (const page of Object.values(PAGES)) {
    add(page.title);
    add(page.intro);
    for (const section of page.sections) {
      add(section.heading);
      section.paragraphs.forEach(add);
      (section.items ?? []).forEach(add);
    }
  }

  for (const calc of CALCULATORS) {
    add(calc.name);
    add(calc.short);
    add(calc.description);
    add(calc.category);
    for (const field of calc.fields) {
      add(field.label);
      for (const opt of field.options ?? []) add(opt.label);
    }
    // Result labels come from the compute function, so run it with defaults.
    const values: Record<string, number | string> = {};
    for (const field of calc.fields) {
      if (field.type === "select") {
        const idx = field.options?.findIndex((o) => o.value === field.default) ?? -1;
        values[field.name] = idx >= 0 ? idx : 0;
      } else if (field.type === "number") {
        values[field.name] = typeof field.default === "number" ? field.default : 0;
      } else {
        values[field.name] = field.default ?? "";
      }
    }
    try {
      for (const result of calc.compute(values)) {
        add(result.label);
        // Only translate plain text values, never numeric output.
        if (!/^[\d\s.,%+\-*/()\u20b9$\u20ac\u00a3]*$/.test(result.value)) {
          add(result.value);
        }
      }
    } catch {
      // ignore calculators that need extra context
    }
  }

  for (const extra of EXTRA_STRINGS) add(extra);

  return Array.from(set).sort();
}

/** Placeholders must survive translation untouched, so they are swapped for
 * numbered tokens before the text is sent to the translation engine. */
function maskPlaceholders(text: string): {
  masked: string;
  names: string[];
} {
  const names: string[] = [];
  const masked = text.replace(/\{(\w+)\}/g, (_match, name: string) => {
    if (!names.includes(name)) names.push(name);
    return `%%${names.length - 1}%%`;
  });
  return { masked, names };
}

function unmaskPlaceholders(text: string, names: string[]): string {
  return text.replace(/%%(\d+)%%/g, (match, index: string) => {
    const name = names[Number(index)];
    return name ? `{${name}}` : match;
  });
}

async function translateWithGoogle(
  strings: string[],
  target: string
): Promise<string[] | null> {
  const maskedStrings = strings.map((text) => maskPlaceholders(text));
  const query = maskedStrings.map((m) => m.masked).join("\n");
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${target}&dt=t&q=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = (await res.json()) as Array<Array<Array<unknown>>>;
  const segments = data[0] ?? [];
  const joined = segments
    .map((seg) => (seg[0] as string) ?? "")
    .join("")
    .split("\n");
  if (joined.length !== strings.length) return null;
  return joined.map(
    (t, i) => unmaskPlaceholders(t.trim(), maskedStrings[i].names) || ""
  );
}

async function translateWithMyMemory(
  strings: string[],
  target: string
): Promise<string[] | null> {
  const maskedStrings = strings.map((text) => maskPlaceholders(text));
  const query = maskedStrings.map((m) => m.masked).join("\n");
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(query)}&langpair=en|${target}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = (await res.json()) as {
    responseData?: { translatedText?: string };
  };
  const text = data.responseData?.translatedText;
  if (!text) return null;
  const parts = text.split("\n");
  if (parts.length !== strings.length) return null;
  return parts.map(
    (t, i) => unmaskPlaceholders(t.trim(), maskedStrings[i].names) || ""
  );
}

async function translateBatch(
  strings: string[],
  target: string
): Promise<string[]> {
  const providers = [translateWithGoogle, translateWithMyMemory];
  for (const provider of providers) {
    try {
      const result = await provider(strings, target);
      if (result) return result;
    } catch {
      // try the next provider
    }
  }
  throw new Error(`all providers failed for ${target}`);
}

async function translateLocale(
  strings: string[],
  target: string
): Promise<Record<string, string>> {
  const batches: string[][] = [];
  for (let i = 0; i < strings.length; i += BATCH_SIZE) {
    batches.push(strings.slice(i, i + BATCH_SIZE));
  }

  const out: Record<string, string> = {};
  let cursor = 0;

  async function worker() {
    while (cursor < batches.length) {
      const index = cursor++;
      const batch = batches[index];
      let translated: string[] | null = null;
      for (let attempt = 0; attempt < 3 && !translated; attempt++) {
        try {
          translated = await translateBatch(batch, target);
        } catch {
          await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
        }
      }
      if (!translated) translated = batch;
      batch.forEach((source, i) => {
        out[source] = translated?.[i] || source;
      });
      process.stdout.write(`  ${target}: ${index + 1}/${batches.length}\r`);
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  console.log("");
  return out;
}

async function main() {
  const strings = collectStrings();
  console.log(`Extracted ${strings.length} unique strings.`);

  if (!existsSync(OUT_DIR)) await mkdir(OUT_DIR, { recursive: true });

  await writeFile(
    path.join(OUT_DIR, "en.json"),
    JSON.stringify({}, null, 2),
    "utf-8"
  );

  const only = process.argv.slice(2);
  const targets = only.length
    ? LOCALES.filter((l) => only.includes(l.code))
    : LOCALES.filter((l) => l.code !== "en");

  for (const locale of targets) {
    console.log(`Translating ${locale.code} (${locale.englishName})...`);
    const dict = await translateLocale(strings, locale.code);
    await writeFile(
      path.join(OUT_DIR, `${locale.code}.json`),
      JSON.stringify(dict, null, 2),
      "utf-8"
    );
    console.log(`Wrote ${locale.code}.json with ${Object.keys(dict).length} entries.`);
  }
}

main();
