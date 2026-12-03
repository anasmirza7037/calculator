import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LocaleProvider } from "@/components/locale-provider";
import { getDictionaryLoader } from "@/i18n/dictionary";
import { getLocale, isLocale, LOCALES } from "@/i18n/locales";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://calchub.example";

export function generateStaticParams() {
  return LOCALES.map((l) => ({ locale: l.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const cfg = getLocale(locale);
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[l.code] = `${siteUrl}/${l.code}`;
  }
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "CalcHub — Free Online Calculators for Health, Finance, Maths & More",
      template: "%s | CalcHub",
    },
    description:
      "Free online calculator hub with 29 calculators for health, finance, maths, geometry and conversions — BMI, EMI, SIP, GST, age, percentage and more. Instant results, no sign-up.",
    applicationName: "CalcHub",
    keywords: [
      "calculator",
      "online calculator",
      "free calculator",
      "emi calculator",
      "bmi calculator",
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: { ...languages, "x-default": `${siteUrl}/en` },
    },
    openGraph: {
      type: "website",
      siteName: "CalcHub",
      url: `${siteUrl}/${locale}`,
      locale: cfg.htmlLang,
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryLoader(locale)();
  const cfg = getLocale(locale);

  return (
    <html lang={cfg.htmlLang} dir={cfg.rtl ? "rtl" : "ltr"}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen flex-col`}
      >
        <LocaleProvider locale={locale} dict={dict}>
          <TooltipProvider>
            <Toaster />
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </TooltipProvider>
        </LocaleProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
