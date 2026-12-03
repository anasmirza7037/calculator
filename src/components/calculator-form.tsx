"use client";

import { useEffect, useMemo, useState } from "react";
import { getCalculator, type Calculator, type Field, type Result } from "@/lib/calculators";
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

function initialValues(calc: Calculator) {
  const v: Record<string, number | string> = {};
  for (const f of calc.fields) {
    if (f.type === "select") {
      const idx = f.options?.findIndex((o: { value: string }) => o.value === f.default) ?? -1;
      v[f.name] = idx >= 0 ? idx : 0;
    } else if (f.type === "number") {
      v[f.name] = typeof f.default === "number" ? f.default : 0;
    } else {
      v[f.name] = f.default ?? "";
      if (!v[f.name] && (f.name === "today" || f.name === "to" || f.name === "from")) {
        v[f.name] = new Date().toISOString().slice(0, 10);
      }
    }
  }
  return v;
}

function numberFields(calc: Calculator, values: Record<string, number | string>) {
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
  const [values, setValues] = useState<Record<string, number | string>>(() =>
    initialValues(calc)
  );

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const results: Result[] = useMemo(() => {
    if (calc.clientOnly && !mounted) return [];
    try {
      return calc.compute(numberFields(calc, values));
    } catch {
      return [{ label: "Error", value: "Calculation nahi ho paaya" }];
    }
  }, [calc, values, mounted]);

  function update(field: Field, raw: string) {
    setValues((prev) => ({
      ...prev,
      [field.name]: field.type === "number" ? (raw === "" ? 0 : Number(raw)) : raw,
    }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{calc.name} Inputs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {calc.fields.map((f) => {
            const id = `f-${f.name}`;
            return (
              <div key={f.name} className="space-y-2">
                <Label htmlFor={id}>
                  {f.label}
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
                          {o.label}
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
          <Button
            variant="outline"
            className="w-full"
            onClick={() =>
              setValues((prev) => {
                const next = { ...prev };
                for (const f of calc.fields) {
                  if (f.type === "number") {
                    next[f.name] = typeof f.default === "number" ? f.default : 0;
                  } else if (f.type === "select") {
                    const idx = f.options?.findIndex((o: { value: string }) => o.value === f.default) ?? -1;
                    next[f.name] = idx >= 0 ? idx : 0;
                  } else {
                    next[f.name] = f.default ?? "";
                    if (!next[f.name] && (f.name === "today" || f.name === "to" || f.name === "from")) {
                      next[f.name] = new Date().toISOString().slice(0, 10);
                    }
                  }
                }
                return next;
              })
            }
          >
            Reset
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="text-lg">Result</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="space-y-3">
            {results.map((r, i) => (
              <div
                key={`${r.label}-${i}`}
                className="flex flex-col gap-1 rounded-lg border bg-background p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <dt className="text-sm text-muted-foreground">{r.label}</dt>
                <dd className="text-base font-semibold break-all sm:text-right">{r.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-muted-foreground">
            Results aapke inputs ke basis par turant update hote hain.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
