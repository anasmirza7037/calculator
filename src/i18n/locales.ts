export type LocaleConfig = {
  code: string;
  name: string;
  englishName: string;
  rtl?: boolean;
  /** BCP-47 tag used for <html lang> and hreflang links */
  htmlLang: string;
};

export const LOCALES: LocaleConfig[] = [
  { code: "en", name: "English", englishName: "English", htmlLang: "en" },
  { code: "hi", name: "हिन्दी", englishName: "Hindi", htmlLang: "hi" },
  { code: "bn", name: "বাংলা", englishName: "Bengali", htmlLang: "bn" },
  { code: "ar", name: "العربية", englishName: "Arabic", htmlLang: "ar", rtl: true },
  { code: "tr", name: "Türkçe", englishName: "Turkish", htmlLang: "tr" },
  { code: "id", name: "Bahasa Indonesia", englishName: "Indonesian", htmlLang: "id" },
  { code: "vi", name: "Tiếng Việt", englishName: "Vietnamese", htmlLang: "vi" },
  { code: "zh", name: "中文", englishName: "Chinese", htmlLang: "zh" },
  { code: "ja", name: "日本語", englishName: "Japanese", htmlLang: "ja" },
  { code: "ko", name: "한국어", englishName: "Korean", htmlLang: "ko" },
];

/**
 * Languages whose dictionaries are not translated yet. They stay out of the
 * language switcher and the URL routes until their dictionary is generated,
 * so visitors never land on a page that promises a language but shows English.
 * Re-enable them by moving the entry into LOCALES once
 * `bun run scripts/build-i18n <code>` has completed for that locale.
 */
export const PENDING_LOCALES: LocaleConfig[] = [
  { code: "es", name: "Español", englishName: "Spanish", htmlLang: "es" },
  { code: "fr", name: "Français", englishName: "French", htmlLang: "fr" },
  { code: "de", name: "Deutsch", englishName: "German", htmlLang: "de" },
  { code: "pt", name: "Português", englishName: "Portuguese", htmlLang: "pt" },
  { code: "it", name: "Italiano", englishName: "Italian", htmlLang: "it" },
  { code: "nl", name: "Nederlands", englishName: "Dutch", htmlLang: "nl" },
  { code: "ru", name: "Русский", englishName: "Russian", htmlLang: "ru" },
  { code: "ur", name: "اردو", englishName: "Urdu", htmlLang: "ur", rtl: true },
];

export const DEFAULT_LOCALE = "en";

export const LOCALE_CODES = LOCALES.map((l) => l.code);

export function isLocale(code: string): boolean {
  return LOCALE_CODES.includes(code);
}

export function getLocale(code: string): LocaleConfig {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

/** Country code -> preferred locale, used for geo based detection on CDNs */
export const COUNTRY_LOCALE: Record<string, string> = {
  IN: "hi",
  BD: "bn",
  PK: "ur",
  NP: "hi",
  LK: "hi",
  ES: "es",
  MX: "es",
  AR: "es",
  CO: "es",
  CL: "es",
  PE: "es",
  FR: "fr",
  BE: "fr",
  CH: "fr",
  DE: "de",
  AT: "de",
  LU: "de",
  PT: "pt",
  BR: "pt",
  MZ: "pt",
  IT: "it",
  MT: "it",
  NL: "nl",
  RU: "ru",
  UA: "ru",
  KZ: "ru",
  UZ: "ru",
  SA: "ar",
  AE: "ar",
  QA: "ar",
  KW: "ar",
  BH: "ar",
  OM: "ar",
  JO: "ar",
  EG: "ar",
  MA: "ar",
  DZ: "ar",
  IQ: "ar",
  LY: "ar",
  TR: "tr",
  ID: "id",
  MY: "id",
  SG: "id",
  VN: "vi",
  CN: "zh",
  TW: "zh",
  HK: "zh",
  MO: "zh",
  JP: "ja",
  KR: "ko",
  US: "en",
  GB: "en",
  AU: "en",
  NZ: "en",
  CA: "en",
  IE: "en",
  ZA: "en",
};

/**
 * Detect the best locale from an Accept-Language header.
 */
export function detectFromAcceptLanguage(header: string | null): string | null {
  if (!header) return null;
  const parts = header
    .split(",")
    .map((p) => {
      const [tag, q] = p.trim().split(";q=");
      return { tag: tag.trim().toLowerCase(), q: q ? parseFloat(q) : 1 };
    })
    .filter((p) => p.tag)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of parts) {
    const base = tag.split("-")[0];
    if (isLocale(base)) return base;
  }
  return null;
}
