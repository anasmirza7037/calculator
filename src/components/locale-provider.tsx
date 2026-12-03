"use client";

import { createContext, useContext, useMemo } from "react";
import type { Dictionary } from "@/i18n/dictionary";
import { translate } from "@/i18n/dictionary";

type LocaleContextValue = {
  locale: string;
  dict: Dictionary;
  t: (text: string, vars?: Record<string, string | number>) => string;
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  dict: {},
  t: (text) => text,
});

export function LocaleProvider({
  locale,
  dict,
  children,
}: {
  locale: string;
  dict: Dictionary;
  children: React.ReactNode;
}) {
  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dict,
      t: (text, vars) => translate(dict, text, vars),
    }),
    [locale, dict]
  );
  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useI18n() {
  return useContext(LocaleContext);
}
