import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalculatorForm } from "@/components/calculator-form";
import { CALCULATORS, getCalculator } from "@/lib/calculators";
import { getDictionaryLoader, translate } from "@/i18n/dictionary";
import { UI } from "@/i18n/content";
import { getLocale, isLocale, LOCALES } from "@/i18n/locales";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://calchub.example";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    CALCULATORS.map((c) => ({ locale: locale.code, slug: c.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const calc = getCalculator(slug);
  if (!calc || !isLocale(locale)) return { title: "Calculator | CalcHub" };
  const dict = await getDictionaryLoader(locale)();
  const description = translate(dict, calc.description);
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[l.code] = `${siteUrl}/${l.code}/calculators/${slug}`;
  }
  return {
    title: `${translate(dict, calc.name)} | CalcHub`,
    description,
    keywords: calc.keywords,
    alternates: {
      canonical: `/${locale}/calculators/${slug}`,
      languages: { ...languages, "x-default": `${siteUrl}/en/calculators/${slug}` },
    },
    openGraph: {
      title: `${translate(dict, calc.name)} | CalcHub`,
      description,
      type: "website",
      url: `/${locale}/calculators/${slug}`,
      locale: getLocale(locale).htmlLang,
    },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const calc = getCalculator(slug);
  if (!calc || !isLocale(locale)) notFound();

  const dict = await getDictionaryLoader(locale)();
  const t = (text: string, vars?: Record<string, string | number>) =>
    translate(dict, text, vars);

  const name = t(calc.name);
  const description = t(calc.description);

  const related = CALCULATORS.filter(
    (c) => c.category === calc.category && c.slug !== calc.slug
  ).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    url: `/${locale}/calculators/${calc.slug}`,
    description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `/${locale}` },
        {
          "@type": "ListItem",
          position: 2,
          name: t(UI.navAllCalculators),
          item: `/${locale}/calculators`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name,
          item: `/${locale}/calculators/${calc.slug}`,
        },
      ],
    },
  };

  const faqLd = calc.faq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: calc.faq.map((f) => ({
          "@type": "Question",
          name: t(f.q),
          acceptedAnswer: { "@type": "Answer", text: t(f.a) },
        })),
      }
    : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <nav className="text-xs text-muted-foreground">
        <Link href={`/${locale}`} className="hover:text-foreground">
          {t(UI.navHome)}
        </Link>
        {" / "}
        <Link href={`/${locale}/calculators`} className="hover:text-foreground">
          {t(UI.navAllCalculators)}
        </Link>
        {" / "}
        <span className="text-foreground">{name}</span>
      </nav>

      <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
        {name}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      <div className="mt-6">
        <CalculatorForm slug={calc.slug} />
      </div>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">
          {t(UI.calcHowToTitle, { name })}
        </h2>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>{t(UI.calcHowToP1)}</p>
          <p>
            {t(UI.calcHowToP2)}{" "}
            <Link
              href={`/${locale}/calculators`}
              className="text-primary hover:underline"
            >
              {t(UI.navAllCalculators)}
            </Link>
          </p>
        </div>
      </section>

      {calc.faq && calc.faq.length > 0 && (
        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold">{t(UI.calcFaqTitle)}</h2>
          {calc.faq.map((f) => (
            <div key={f.q} className="rounded-lg border p-4">
              <p className="font-medium">{t(f.q)}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t(f.a)}</p>
            </div>
          ))}
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold">{t(UI.calcRelatedTitle)}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {related.map((c) => (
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
      )}
    </div>
  );
}
