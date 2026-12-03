"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCALES } from "@/i18n/locales";
import { useI18n } from "@/components/locale-provider";

export function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale } = useI18n();
  const [pending, startTransition] = useTransition();

  function switchTo(code: string) {
    const segments = pathname.split("/");
    segments[1] = code;
    const next = segments.join("/") || `/${code}`;
    document.cookie = `calc_locale=${code}; path=/; max-age=${60 * 60 * 24 * 365}`;
    startTransition(() => {
      router.push(next);
      router.refresh();
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          disabled={pending}
          aria-label="Change language"
          className="gap-1.5"
        >
          <Globe className="h-4 w-4" />
          <span className="uppercase">{locale}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-80 overflow-y-auto">
        {LOCALES.map((l) => (
          <DropdownMenuItem
            key={l.code}
            onSelect={() => switchTo(l.code)}
            className={l.code === locale ? "font-semibold" : undefined}
          >
            <span>{l.name}</span>
            <span className="ml-2 text-xs text-muted-foreground">
              {l.englishName}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
