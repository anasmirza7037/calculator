import type { MetadataRoute } from "next";
import { CALCULATORS } from "@/lib/calculators";
import { LOCALES } from "@/i18n/locales";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://calchub.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/calculators",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const path of staticPaths) {
      entries.push({
        url: `${BASE}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: path === "" ? 1 : 0.6,
      });
    }
    for (const calc of CALCULATORS) {
      entries.push({
        url: `${BASE}/${locale}/calculators/${calc.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
