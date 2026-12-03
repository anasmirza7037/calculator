"use client";

import { useEffect, useMemo, useState } from "react";
import { getCalculator, type Field, type Result } from "@/lib/calculators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useI18n } from "@/components/locale-provider";
import { UI } from "@/i18n/content";

function defaultValues(calc: NonNullable<ReturnType<typeof getCalculator>>) {
  const v: Record<string, number | string> = {};
  for (const f of calc.fields) {
    if (f.type === "select") {
      const idx = f.options?.findIndex((o) => o.value === f.default) ?? -1;
      v[f.name] = idx >= 0 ? idx : 0;
    } else if (f.type === "number") {
      v[f.name] = typeof f.default === "number" ? f.default : 0;
    } else {
      v[f.name] = f.default ?? "";
      if (!v[f.name] && ["today", "to", "from"].includes(f.name)) {
        v[f.name] = new Date().toISOString().slice(0, 10);
      }
    }
  }
  return v;
}

function numericValues(
  calc: NonNullable<ReturnType<typeof getCalculator>>,
  values: Record<string, number | string>
) {
  const out: Record<string, number | string> = {};
  for (const f of calc.fields) {
    if (f.type === "number") {
      const raw = Number(values[f.name]);
      out[f.name] = Number.isFinite(raw) ? raw : 0;
    } else {
      out[f.name] = values[f.name] ?? "";
    }
  }
  return out;
}

export function CalculatorForm({ slug }: { slug: string }) {
  const calc = getCalculator(slug)!;
  const { t } = useI18n();
  const [values, setValues] = useState<Record<string, number | string>>(() =>
    defaultValues(calc)
  );
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const results: Result[] = useMemo(() => {
    if (calc.clientOnly && !mounted) return [];
    try {
      return calc.compute(numericValues(calc, values));
    } catch {
      return [{ label: "Error", value: "The calculation could not be completed" }];
    }
  }, [calc, values, mounted]);

  function update(field: Field, raw: string) {
    setValues((prev) => ({
      ...prev,
      [field.name]: field.type === "number" ? (raw === "" ? 0 : Number(raw)) : raw,
    }));
  }

  function reset() {
    setValues(defaultValues(calc));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {t(calc.name)} — {t(UI.calcInputs)}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {calc.fields.map((f) => {
            const id = `f-${f.name}`;
            return (
              <div key={f.name} className="space-y-2">
                <Label htmlFor={id}>
                  {t(f.label)}
                  {f.suffix ? (
                    <span className="ml-1 text-muted-foreground">({f.suffix})</span>
                  ) : null}
                </Label>
                {f.type === "select" ? (
                  <Select
                    value={String(values[f.name] ?? 0)}
                    onValueChange={(v) =>
                      setValues((prev) => ({ ...prev, [f.name]: Number(v) }))
                    }
                  >
                    <SelectTrigger id={id} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(f.options ?? []).map((o, i) => (
                        <SelectItem key={o.value} value={String(i)}>
                          {t(o.label)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : f.type === "textarea" ? (
                  <textarea
                    id={id}
                    rows={6}
                    value={String(values[f.name] ?? "")}
                    onChange={(e) => update(f, e.target.value)}
                    placeholder={f.placeholder}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <Input
                      id={id}
                      type={f.type === "number" ? "number" : "text"}
                      inputMode={f.type === "number" ? "decimal" : undefined}
                      step={f.step}
                      value={String(values[f.name] ?? "")}
                      onChange={(e) => update(f, e.target.value)}
                      placeholder={f.placeholder}
                    />
                  </div>
                )}
              </div>
            );
          })}
          <Button variant="outline" className="w-full" onClick={reset}>
            {t(UI.calcReset)}
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="text-lg">{t(UI.calcResult)}</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="space-y-3">
            {results.map((r, i) => (
              <div
                key={`${r.label}-${i}`}
                className="flex flex-col gap-1 rounded-lg border bg-background p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <dt className="text-sm text-muted-foreground">
                  {t(r.label, r.vars)}
                </dt>
                <dd className="text-base font-semibold break-all sm:text-right">
                  {t(r.value)}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-muted-foreground">
            {t(UI.calcLiveNote)}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
