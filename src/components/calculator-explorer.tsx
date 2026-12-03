"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
type CalcCard = {
  slug: string;
  name: string;
  short: string;
  category: string;
  keywords: string[];
};
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useI18n } from "@/components/locale-provider";
import { UI } from "@/i18n/content";

export function CalculatorExplorer({ calculators }: { calculators: CalcCard[] }) {
  const [query, setQuery] = useState("");
  const { t, locale } = useI18n();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return calculators;
    return calculators.filter((c) =>
      [c.name, c.short, c.category, ...c.keywords].join(" ").toLowerCase().includes(q)
    );
  }, [query, calculators]);

  const grouped = useMemo(() => {
    const map = new Map<string, CalcCard[]>();
    for (const c of filtered) {
      const list = map.get(c.category) ?? [];
      list.push(c);
      map.set(c.category, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="space-y-8">
      <div className="relative mx-auto max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(UI.homeSearchPlaceholder)}
          className="h-11 pl-9"
          aria-label="Search calculators"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">
          {t(UI.homeNoResults)}
        </p>
      ) : (
        grouped.map(([category, items]) => (
          <section key={category} className="space-y-3">
            <h2 className="text-lg font-semibold">{category}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((c) => (
                <Link key={c.slug} href={`/${locale}/calculators/${c.slug}`} className="group">
                  <Card className="h-full transition-colors group-hover:border-primary/50">
                    <CardContent className="space-y-1.5">
                      <p className="font-medium leading-tight">{c.name}</p>
                      <p className="text-sm text-muted-foreground">{c.short}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
