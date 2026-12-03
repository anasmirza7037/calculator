import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { CATEGORIES, CALCULATORS } from "@/lib/calculators";

export const metadata: Metadata = {
  title: "All Free Online Calculators — Full List | CalcHub",
  description:
    "CalcHub ke sabhi free calculators ki list — health, finance, maths, geometry, conversion aur content tools. Har calculator ka apna page.",
  alternates: { canonical: "/calculators" },
};

export default function CalculatorsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        All Calculators
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {CALCULATORS.length} free calculators, {CATEGORIES.length} categories mein.
      </p>

      <AdSlot className="my-8" />

      <div className="mt-6 space-y-8">
        {CATEGORIES.map((cat) => (
          <section key={cat} className="space-y-3">
            <h2 className="text-lg font-semibold">{cat}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CALCULATORS.filter((c) => c.category === cat).map((c) => (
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
        ))}
      </div>
    </div>
  );
}
