import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorExplorer } from "@/components/calculator-explorer";
import { AdSlot } from "@/components/ad-slot";
import { CALCULATORS } from "@/lib/calculators";

export const metadata: Metadata = {
  title: "CalcHub — Free Online Calculators for Health, Finance, Maths & More",
  description:
    "Free online calculator hub — BMI, EMI, SIP, GST, age, percentage, area, temperature converter aur 29 free calculators. Bina sign-up, instant results.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "CalcHub — Free Online Calculators",
    description:
      "29 free calculators for health, finance, maths, geometry aur conversions. Instant results, mobile friendly.",
    url: "/",
    type: "website",
  },
};

const POPULAR = [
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

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="space-y-5 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Sabhi Free Online Calculators, Ek Jagah
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Health, finance, maths, geometry aur unit conversion — {CALCULATORS.length}{" "}
          calculators jo turant aur bilkul accurate result dete hain. Koi sign-up nahi,
          koi fees nahi.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href="/calculators"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Sabhi calculators dekhein
          </Link>
          <Link
            href="/calculators/emi-calculator"
            className="rounded-lg border px-4 py-2 text-sm font-medium"
          >
            EMI calculator try karein
          </Link>
        </div>
      </section>

      <AdSlot className="my-8" />

      <section className="py-4">
        <CalculatorExplorer
          calculators={CALCULATORS.map((c) => ({
            slug: c.slug,
            name: c.name,
            short: c.short,
            category: c.category,
            keywords: c.keywords,
          }))}
        />
      </section>

      <AdSlot className="my-8" />

      <section className="mt-10 space-y-4 rounded-xl border p-6">
        <h2 className="text-xl font-semibold">Popular calculators</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {POPULAR.map((slug) => {
            const calc = CALCULATORS.find((c) => c.slug === slug);
            if (!calc) return null;
            return (
              <li key={slug}>
                <Link
                  href={`/calculators/${slug}`}
                  className="text-sm text-primary underline-offset-4 hover:underline"
                >
                  {calc.name}
                </Link>
                <span className="block text-sm text-muted-foreground">{calc.short}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-xl font-semibold">
          CalcHub kyun? Aapke calculations ke liye bharosa
        </h2>
        <div className="grid gap-4 text-sm text-muted-foreground sm:grid-cols-3">
          <div className="rounded-xl border p-4">
            <p className="font-medium text-foreground">100% Free</p>
            <p className="mt-1">
              Har calculator free hai — koi login, koi subscription aur koi hidden
              charge nahi.
            </p>
          </div>
          <div className="rounded-xl border p-4">
            <p className="font-medium text-foreground">Instant results</p>
            <p className="mt-1">
              Values change karte hi result update ho jata hai, isliye aapko baar
              baar calculate button dabane ki zaroorat nahi.
            </p>
          </div>
          <div className="rounded-xl border p-4">
            <p className="font-medium text-foreground">Mobile friendly</p>
            <p className="mt-1">
              Phone, tablet aur laptop — har device par smoothly chalta hai aur
              fast load hota hai.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
