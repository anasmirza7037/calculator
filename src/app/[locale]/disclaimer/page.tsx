import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { PAGES } from "@/i18n/content";
import { getDictionaryLoader, translate } from "@/i18n/dictionary";
import { isLocale } from "@/i18n/locales";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryLoader(locale)();
  const page = PAGES["disclaimer"];
  return {
    title: translate(dict, page.metaTitle ?? page.title),
    description: translate(dict, page.metaDescription ?? page.intro ?? page.title),
    alternates: { canonical: `/${locale}/disclaimer` },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = await getDictionaryLoader(locale)();
  return <ContentPage page="disclaimer" dict={dict} />;
}
