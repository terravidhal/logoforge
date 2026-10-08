import type { MetadataRoute } from "next";

import { docsNav } from "@/lib/docs-nav";
import { categories, logos } from "@/lib/logos";
import { siteUrl } from "@/lib/site";

// Built once (also for the static Cloudflare export, scripts/build-cf.mts).
export const dynamic = "force-static";
/** Every public page: home, categories, one page per logo. New routes go here. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/cloud`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/sponsors`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/legal`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/categories`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...docsNav.map((d) => ({
      url: `${siteUrl}${d.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...categories
      .filter((c) => c.count > 0)
      .map((c) => ({
        url: `${siteUrl}/categories/${c.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
    ...logos.map((l) => ({
      url: `${siteUrl}/logos/${l.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
