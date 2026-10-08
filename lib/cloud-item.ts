import { cloudCode, parseCloud } from "@/lib/cloud";
import { getLogo } from "@/lib/logos";

/**
 * shadcn registry item for a logo cloud:
 *   npx shadcn@latest add "<site>/r/cloud.json?logos=vercel,stripe&layout=marquee"
 * Installs components/logo-cloud.tsx and, as registry dependencies, every logo component it
 * imports. The query string is the config, so it is answered per request — by a Vercel function
 * (app/r/cloud.json/route.vercel.ts) or the Cloudflare Worker (cloudflare/worker.ts).
 */
export function cloudItem(url: URL) {
  const config = parseCloud(url.searchParams, (slug) => Boolean(getLogo(slug)));
  const items = config.logos.map((slug) => {
    const logo = getLogo(slug)!;
    return { slug, name: logo.name, variants: logo.variants };
  });
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "logo-cloud",
    type: "registry:block",
    title: "Logo cloud",
    description: `A ${config.layout} logo cloud with ${items.map((i) => i.name).join(", ")}.`,
    dependencies: [],
    // Full URLs on the origin that served this item (prod, preview or local):
    // resolves without any components.json registry entry.
    registryDependencies: config.logos.map((slug) => `${url.origin}/r/${slug}.json`),
    files: [
      {
        path: "registry/blocks/logo-cloud.tsx",
        content: cloudCode(config, items),
        type: "registry:component",
        target: "components/logo-cloud.tsx",
      },
    ],
  };
}

export const CLOUD_ITEM_HEADERS = { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" };
