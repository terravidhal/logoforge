import "server-only";

import { componentName, installCommand } from "@/lib/component-name";
import { categories, logos, type Logo } from "@/lib/logos";
import { siteUrl } from "@/lib/site";

/** Public JSON API shapes — absolute URLs so clients can use them as-is. */

export const API_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "public, max-age=3600",
};

export function apiLogo(logo: Logo) {
  return {
    slug: logo.slug,
    name: logo.name,
    aliases: logo.aliases,
    categories: logo.categories,
    hex: logo.hex,
    url: logo.url,
    guidelines: logo.guidelines,
    page: `${siteUrl}/logos/${logo.slug}`,
    svg: Object.fromEntries(logo.variants.map((v) => [v, `${siteUrl}/logos/${logo.slug}/${v}.svg`])),
    component: componentName(logo.slug),
    install: installCommand(logo.slug),
    registry: `${siteUrl}/r/${logo.slug}.json`,
  };
}

export function apiIndex() {
  return {
    name: "Logoforge",
    homepage: siteUrl,
    license: "Logos are trademarks of their owners. Artwork from CC0 sources; see each logo's sources.",
    count: logos.length,
    categories: categories.filter((c) => c.count > 0),
    logos: logos.map(apiLogo),
  };
}
