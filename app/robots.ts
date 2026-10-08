import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

// Built once (also for the static Cloudflare export, scripts/build-cf.mts).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /cloud?… share links are indexed once, via the canonical /cloud.
      disallow: ["/mcp", "/r/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
