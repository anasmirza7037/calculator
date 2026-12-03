"use client";

import Link from "next/link";
import { useI18n } from "@/components/locale-provider";
import { UI } from "@/i18n/content";

export function SiteFooter() {
  const { t, locale } = useI18n();

  const popular = [
    { href: `/${locale}/calculators/bmi-calculator`, label: "BMI Calculator" },
    { href: `/${locale}/calculators/emi-calculator`, label: "Loan EMI Calculator" },
    {
      href: `/${locale}/calculators/percentage-calculator`,
      label: "Percentage Calculator",
    },
    { href: `/${locale}/calculators/age-calculator`, label: "Age Calculator" },
  ];

  const legal = [
    { href: `/${locale}/about`, label: t(UI.footerAboutUs) },
    { href: `/${locale}/contact`, label: t(UI.navContact) },
    { href: `/${locale}/privacy-policy`, label: t(UI.footerPrivacy) },
    { href: `/${locale}/terms`, label: t(UI.footerTerms) },
    { href: `/${locale}/disclaimer`, label: t(UI.footerDisclaimer) },
  ];

  return (
    <footer className="mt-16 border-t bg-muted/30">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-base font-semibold">CalcHub</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            {t(UI.footerTagline)}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">{t(UI.footerPopular)}</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {popular.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foreground">
                  {t(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">{t(UI.footerLegal)}</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t px-4 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} CalcHub. {t(UI.footerRights)}
      </div>
    </footer>
  );
}
