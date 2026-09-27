import { NextResponse } from "next/server";

import { cloudCode, parseCloud } from "@/lib/cloud";
import { getLogo } from "@/lib/logos";

// The query string is the config: rendered per request (the static [item]
// route can't see query params).
export const dynamic = "force-dynamic";

/**
 * shadcn registry item for a logo cloud:
 *   npx shadcn@latest add "<site>/r/cloud.json?logos=vercel,stripe&layout=marquee"
 * Installs components/logo-cloud.tsx and, as registry dependencies, every
 * logo component it imports.
 */
export function GET(request: Request) {
  const { searchParams: params, origin } = new URL(request.url);
  const config = parseCloud(params, (slug) => Boolean(getLogo(slug)));
  const items = config.logos.map((slug) => {
    const logo = getLogo(slug)!;
    return { slug, name: logo.name, variants: logo.variants };
  });

  return NextResponse.json(
    {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: "logo-cloud",
      type: "registry:block",
      title: "Logo cloud",
      description: `A ${config.layout} logo cloud with ${items.map((i) => i.name).join(", ")}.`,
      dependencies: [],
      // Full URLs on the origin that served this item (prod, preview or local):
      // resolves without any components.json registry entry.
      registryDependencies: config.logos.map((slug) => `${origin}/r/${slug}.json`),
      files: [
        {
          path: "registry/blocks/logo-cloud.tsx",
          content: cloudCode(config, items),
          type: "registry:component",
          target: "components/logo-cloud.tsx",
        },
      ],
    },
    { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" } },
  );
}
