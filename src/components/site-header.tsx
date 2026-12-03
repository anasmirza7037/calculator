"use client";

import Link from "next/link";
import { Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/locale-provider";
import { UI } from "@/i18n/content";
import { LanguageSwitcher } from "@/components/language-switcher";

export function SiteHeader() {
  const { t, locale } = useI18n();

  const nav = [
    { href: `/${locale}/calculators`, label: t(UI.navAllCalculators) },
    { href: `/${locale}/about`, label: t(UI.navAbout) },
    { href: `/${locale}/contact`, label: t(UI.navContact) },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Calculator className="h-4 w-4" />
          </span>
          <span className="text-base sm:text-lg">CalcHub</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {nav.map((item) => (
            <Button key={item.href} asChild variant="ghost" size="sm">
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
