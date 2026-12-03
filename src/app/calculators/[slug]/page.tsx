import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalculatorForm } from "@/components/calculator-form";
import { AdSlot } from "@/components/ad-slot";
import { CALCULATORS, getCalculator } from "@/lib/calculators";

export function generateStaticParams() {
  return CALCULATORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const calc = getCalculator(slug);
  if (!calc) return { title: "Calculator not found | CalcHub" };
  return {
    title: `${calc.name} — Free Online ${calc.name} | CalcHub`,
    description: calc.description,
    alternates: { canonical: `/calculators/${calc.slug}` },
    keywords: calc.keywords,
    openGraph: {
      title: `${calc.name} | CalcHub`,
      description: calc.description,
      type: "website",
      url: `/calculators/${calc.slug}`,
    },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const calc = getCalculator(slug);
  if (!calc) notFound();

  const related = CALCULATORS.filter(
    (c) => c.category === calc.category && c.slug !== calc.slug
  ).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: calc.name,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    url: `/calculators/${calc.slug}`,
    description: calc.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Calculators",
          item: "/calculators",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: calc.name,
          item: `/calculators/${calc.slug}`,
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
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <nav className="text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        {" / "}
        <Link href="/calculators" className="hover:text-foreground">
          Calculators
        </Link>
        {" / "}
        <span className="text-foreground">{calc.name}</span>
      </nav>

      <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
        {calc.name}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">{calc.description}</p>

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

      <AdSlot className="my-8" />

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">
          {calc.name} kaise use karein
        </h2>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>
            {calc.name} mein apni values daalein — results turant update ho jayenge.
            Ye calculator har device par fast chalta hai aur koi data save ya
            store nahi karta.
          </p>
          <p>
            Aap is page ko bookmark kar sakte hain, ya apne kaam ke hisaab se{" "}
            <Link href="/calculators" className="text-primary hover:underline">
              sabhi calculators
            </Link>{" "}
            browse kar sakte hain.
          </p>
        </div>
      </section>

      {calc.faq && calc.faq.length > 0 && (
        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold">Frequently Asked Questions</h2>
          {calc.faq.map((f) => (
            <div key={f.q} className="rounded-lg border p-4">
              <p className="font-medium">{f.q}</p>
              <p className="mt-1 text-sm text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold">Related calculators</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {related.map((c) => (
              <Link
                key={c.slug}
                href={`/calculators/${c.slug}`}
                className="rounded-lg border p-3 text-sm hover:border-primary/50"
              >
                <p className="font-medium">{c.name}</p>
                <p className="text-muted-foreground">{c.short}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
