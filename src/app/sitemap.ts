import type { MetadataRoute } from "next";
import { CALCULATORS } from "@/lib/calculators";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://calchub.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/calculators", "/about", "/contact", "/privacy-policy", "/terms", "/disclaimer"].map(
    (path) => ({
      url: `${BASE}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.6,
    })
  );
  const calcRoutes = CALCULATORS.map((c) => ({
    url: `${BASE}/calculators/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  return [...staticRoutes, ...calcRoutes];
}
