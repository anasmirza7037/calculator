import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorExplorer } from "@/components/calculator-explorer";
import { CALCULATORS } from "@/lib/calculators";
import { getDictionaryLoader, translate } from "@/i18n/dictionary";
import { UI } from "@/i18n/content";
import { isLocale } from "@/i18n/locales";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryLoader(locale)();
  return {
    title: translate(dict, UI.homeTitle),
    description: translate(dict, UI.homeSubtitle, { n: CALCULATORS.length }),
    alternates: { canonical: `/${locale}` },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = await getDictionaryLoader(locale)();
  const t = (text: string, vars?: Record<string, string | number>) =>
    translate(dict, text, vars);

  const cards = CALCULATORS.map((c) => ({
    slug: c.slug,
    name: t(c.name),
    short: t(c.short),
    category: t(c.category),
    keywords: c.keywords,
  }));

  const popular = [
    "bmi-calculator",
    "emi-calculator",
    "percentage-calculator",
    "age-calculator",
    "sip-calculator",
    "gst-calculator",
    "discount-calculator",
    "compound-interest-calculator",
    "calorie-calculator",
    "percentage-increase-decrease-calculator",
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="space-y-5 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t(UI.homeTitle)}
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          {t(UI.homeSubtitle, { n: CALCULATORS.length })}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href={`/${locale}/calculators`}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            {t(UI.homeCtaAll)}
          </Link>
          <Link
            href={`/${locale}/calculators/emi-calculator`}
            className="rounded-lg border px-4 py-2 text-sm font-medium"
          >
            {t(UI.homeCtaTry)}
          </Link>
        </div>
      </section>

      <section className="py-4">
        <CalculatorExplorer calculators={cards} />
      </section>

      <section className="mt-10 space-y-4 rounded-xl border p-6">
        <h2 className="text-xl font-semibold">{t(UI.homePopularTitle)}</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {popular.map((slug) => {
            const calc = CALCULATORS.find((c) => c.slug === slug);
            if (!calc) return null;
            return (
              <li key={slug}>
                <Link
                  href={`/${locale}/calculators/${slug}`}
                  className="text-sm text-primary underline-offset-4 hover:underline"
                >
                  {t(calc.name)}
                </Link>
                <span className="block text-sm text-muted-foreground">
                  {t(calc.short)}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-xl font-semibold">{t(UI.homeWhyTitle)}</h2>
        <div className="grid gap-4 text-sm text-muted-foreground sm:grid-cols-3">
          <div className="rounded-xl border p-4">
            <p className="font-medium text-foreground">{t(UI.homeWhyFreeTitle)}</p>
            <p className="mt-1">{t(UI.homeWhyFreeText)}</p>
          </div>
          <div className="rounded-xl border p-4">
            <p className="font-medium text-foreground">
              {t(UI.homeWhyInstantTitle)}
            </p>
            <p className="mt-1">{t(UI.homeWhyInstantText)}</p>
          </div>
          <div className="rounded-xl border p-4">
            <p className="font-medium text-foreground">
              {t(UI.homeWhyMobileTitle)}
            </p>
            <p className="mt-1">{t(UI.homeWhyMobileText)}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
