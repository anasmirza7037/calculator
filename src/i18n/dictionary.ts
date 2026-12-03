import type { LocaleConfig } from "./locales";
import { DEFAULT_LOCALE, getLocale } from "./locales";

export type Dictionary = Record<string, string>;

const loaders: Record<string, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en.json").then((m) => m.default as Dictionary),
  hi: () => import("./dictionaries/hi.json").then((m) => m.default as Dictionary),
  bn: () => import("./dictionaries/bn.json").then((m) => m.default as Dictionary),
  ur: () => import("./dictionaries/ur.json").then((m) => m.default as Dictionary),
  es: () => import("./dictionaries/es.json").then((m) => m.default as Dictionary),
  fr: () => import("./dictionaries/fr.json").then((m) => m.default as Dictionary),
  de: () => import("./dictionaries/de.json").then((m) => m.default as Dictionary),
  pt: () => import("./dictionaries/pt.json").then((m) => m.default as Dictionary),
  it: () => import("./dictionaries/it.json").then((m) => m.default as Dictionary),
  nl: () => import("./dictionaries/nl.json").then((m) => m.default as Dictionary),
  ru: () => import("./dictionaries/ru.json").then((m) => m.default as Dictionary),
  ar: () => import("./dictionaries/ar.json").then((m) => m.default as Dictionary),
  tr: () => import("./dictionaries/tr.json").then((m) => m.default as Dictionary),
  id: () => import("./dictionaries/id.json").then((m) => m.default as Dictionary),
  vi: () => import("./dictionaries/vi.json").then((m) => m.default as Dictionary),
  zh: () => import("./dictionaries/zh.json").then((m) => m.default as Dictionary),
  ja: () => import("./dictionaries/ja.json").then((m) => m.default as Dictionary),
  ko: () => import("./dictionaries/ko.json").then((m) => m.default as Dictionary),
};

export function getDictionaryLoader(locale: string) {
  return loaders[locale] ?? loaders[DEFAULT_LOCALE];
}

export function getDictionarySync(locale: string): Dictionary {
  // Placeholder used only for the English locale, which needs no translation.
  return {};
}

/**
 * Translate an English source string using the dictionary for the active locale.
 * Unknown strings fall back to the English original.
 */
export function translate(
  dict: Dictionary | undefined,
  text: string,
  vars?: Record<string, string | number>
): string {
  let out = (dict && dict[text]) || text;
  if (vars) {
    for (const [key, value] of Object.entries(vars)) {
      out = out.split(`{${key}}`).join(String(value));
    }
  }
  return out;
}

export function localeConfig(locale: string): LocaleConfig {
  return getLocale(locale);
}
