# CalcHub — Free Online Calculators

A multilingual calculator website (29 calculators) built for organic traffic and
later Google AdSense monetisation.

- **Stack**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui
- **Rendering**: every page is statically pre-rendered (SSG) — fast, cheap to host, great for SEO
- **Languages**: 10 languages live (English, Hindi, Bengali, Arabic, Turkish, Indonesian, Vietnamese, Chinese, Japanese, Korean) with automatic locale detection
- **No backend**: all calculations run in the browser, no user data is stored

---

## 1. Local development

```bash
bun install
bun run dev          # http://localhost:4000
bun run typecheck    # TypeScript check
bun run build        # production build
```

## 2. Deploy to Vercel (recommended — free tier)

1. Push the project to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) → **Import Project** → pick your repo.
3. Framework preset: **Next.js** (auto-detected). Leave the build command as `bun run build`
   (or change the install command to `bun install`).
4. Click **Deploy**. You get a live `*.vercel.app` URL in ~1 minute.
5. Connect your own domain: **Project → Settings → Domains → Add** your domain and
   point the DNS records Vercel gives you (A record `76.76.21.21` or CNAME `cname.vercel-dns.com`).

## 3. Deploy to Netlify / Cloudflare Pages / any Node host

The project is a standard Next.js app, so it also works with:

- **Netlify**: `npm i -g netlify-cli && netlify deploy --prod` (build command `bun run build`,
  publish directory `.next` — or just link the repo in the Netlify UI).
- **Cloudflare Pages**: build `bun run build`, output `.next` (needs the Next.js adapter).
- **Self-hosted / any VPS**: `bun run build && bun run start` behind Nginx or Caddy.

## 4. Environment variables

Copy `.env.example` to `.env.local` (or set them in your host's dashboard):

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

`NEXT_PUBLIC_SITE_URL` is used for canonical URLs, `hreflang` alternate links,
`sitemap.xml` and Open Graph URLs — set it to your real domain before going live.

## 5. After going live

1. **Verify the domain** in [Google Search Console](https://search.google.com/search-console)
   and submit `https://yourdomain.com/sitemap.xml`.
2. **Language targeting**: in Search Console → Languages, confirm each locale is
   indexed separately. The `hreflang` tags are already in the page head.
3. **AdSense** (when you are ready):
   - Get your publisher ID (`ca-pub-XXXXXXXXXXXXXXXX`) and an ad slot ID.
   - Add the AdSense script in `src/app/[locale]/layout.tsx`.
   - Add ad slots inside `src/app/[locale]/page.tsx` and
     `src/app/[locale]/calculators/[slug]/page.tsx`.
   - Put your publisher ID in `public/ads.txt`.
   - Add the privacy-policy disclosures you need to the Privacy page.
4. **Keep growing**: add new calculators to `src/lib/calculators.ts` — every entry
   automatically gets a page, a sitemap entry, hreflang tags and JSON-LD.

## 6. Adding a calculator

```ts
{
  slug: "my-calculator",          // URL: /calculators/my-calculator
  name: "My Calculator",
  category: "Finance",
  short: "One line description.",
  description: "SEO description for the page.",
  keywords: ["my calculator", "..."],
  fields: [
    { name: "amount", label: "Amount", type: "number", default: 1000, suffix: "₹" },
    { name: "mode", label: "Mode", type: "select", default: 0, options: [
      { value: "a", label: "Option A" },
      { value: "b", label: "Option B" },
    ]},
  ],
  compute: (v) => [
    { label: "Result", value: String(v.amount * 2) },
  ],
}
```

Then run the translation script to add the new strings to every language:

```bash
bun run scripts/build-i18n     # re-translates all locales
bun run scripts/apply-overrides # re-applies the hand written corrections
```

Locales listed in `PENDING_LOCALES` (`src/i18n/locales.ts`) are not exposed in the
language switcher until their dictionary is generated — move an entry into
`LOCALES` once `bun run scripts/build-i18n <code>` has finished for it.

## 7. Project structure

```
src/
  app/[locale]/            # every page lives under a locale prefix
    layout.tsx             # loads the dictionary, sets <html lang dir>
    page.tsx               # home
    calculators/           # list + [slug] detail pages
    about|contact|privacy-policy|terms|disclaimer
  components/              # header, footer, forms, language switcher
  i18n/
    locales.ts             # supported languages + detection helpers
    content.ts             # all English copy (single source of truth)
    dictionaries/*.json    # generated translations
    overrides/*.json       # hand corrected translations
  lib/calculators.ts       # the calculator registry
scripts/
  build-i18n.ts            # extracts strings + translates them
  apply-overrides.ts       # merges manual corrections
proxy.ts                   # locale detection + redirect
```

## 8. Notes

- `bun run build` generates **365 static pages** (10 languages × 37 routes).
- The proxy redirects `/` to the visitor's best matching language using the
  `calc_locale` cookie, the country header (`x-vercel-ip-country` /
  `cf-ipcountry`) and then the `Accept-Language` header.
- Arabic pages are rendered right-to-left (`dir="rtl"`).
