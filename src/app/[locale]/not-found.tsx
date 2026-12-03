import Link from "next/link";
import { getDictionaryLoader, translate } from "@/i18n/dictionary";
import { NOT_FOUND } from "@/i18n/content";

export default async function NotFound() {
  const dict = await getDictionaryLoader("en")();
  const t = (text: string) => translate(dict, text);

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="text-6xl font-bold">{t(NOT_FOUND.code)}</p>
      <h1 className="text-xl font-semibold">{t(NOT_FOUND.title)}</h1>
      <p className="text-sm text-muted-foreground">{t(NOT_FOUND.text)}</p>
      <Link
        href="/en/calculators"
        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
      >
        {t(NOT_FOUND.cta)}
      </Link>
    </div>
  );
}
