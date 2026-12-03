import type { Metadata } from "next";
import Link from "next/link";
import { CALCULATORS, CATEGORIES } from "@/lib/calculators";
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
    title: translate(dict, UI.allTitle),
    description: translate(dict, UI.allSubtitle, {
      n: CALCULATORS.length,
      c: CATEGORIES.length,
    }),
    alternates: { canonical: `/${locale}/calculators` },
  };
}

export default async function CalculatorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = await getDictionaryLoader(locale)();
  const t = (text: string, vars?: Record<string, string | number>) =>
    translate(dict, text, vars);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        {t(UI.allTitle)}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(UI.allSubtitle, { n: CALCULATORS.length, c: CATEGORIES.length })}
      </p>

      <div className="mt-6 space-y-8">
        {CATEGORIES.map((cat) => (
          <section key={cat} className="space-y-3">
            <h2 className="text-lg font-semibold">{t(cat)}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CALCULATORS.filter((c) => c.category === cat).map((c) => (
                <Link
                  key={c.slug}
                  href={`/${locale}/calculators/${c.slug}`}
                  className="rounded-lg border p-3 text-sm hover:border-primary/50"
                >
                  <p className="font-medium">{t(c.name)}</p>
                  <p className="text-muted-foreground">{t(c.short)}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
