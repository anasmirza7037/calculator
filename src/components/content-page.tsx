import { PAGES } from "@/i18n/content";
import { translate } from "@/i18n/dictionary";
import type { Dictionary } from "@/i18n/dictionary";

export function ContentPage({
  page,
  dict,
}: {
  page: keyof typeof PAGES;
  dict: Dictionary;
}) {
  const content = PAGES[page];
  const t = (text: string) => translate(dict, text);

  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-10">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        {t(content.title)}
      </h1>
      {content.intro ? (
        <p className="text-muted-foreground">{t(content.intro)}</p>
      ) : null}

      {content.sections.map((section) => (
        <section key={section.heading} className="space-y-3">
          <h2 className="text-xl font-semibold">{t(section.heading)}</h2>
          {section.paragraphs.map((p, i) => (
            <p key={i} className="text-sm text-muted-foreground">
              {t(p)}
            </p>
          ))}
          {section.items && section.items.length > 0 ? (
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {section.items.map((item) => (
                <li key={item}>{t(item)}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </article>
  );
}
