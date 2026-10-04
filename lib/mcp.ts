import { readFile } from "node:fs/promises";
import path from "node:path";

import { createMcpHandler } from "mcp-handler";
import { z } from "zod";

import {
  cloudCode,
  cloudInstallCommand,
  cloudQuery,
  CLOUD_MAX,
  CLOUD_MIN,
  DEFAULT_HEADING,
  type CloudConfig,
} from "@/lib/cloud";
import { componentName, installCommand } from "@/lib/component-name";
import { catalog, categories, getLogo, type Variant } from "@/lib/logos";
import { readComponentSource } from "@/lib/registry";
import { searchCatalog } from "@/lib/search";
import { siteUrl } from "@/lib/site";

function text(value: unknown) {
  return {
    content: [
      {
        type: "text" as const,
        text: typeof value === "string" ? value : JSON.stringify(value, null, 2),
      },
    ],
  };
}

function summary(slug: string) {
  const logo = getLogo(slug);
  if (!logo) return null;
  return {
    slug: logo.slug,
    name: logo.name,
    categories: logo.categories,
    brandColor: logo.hex,
    variants: logo.variants,
    component: componentName(logo.slug),
    install: installCommand(logo.slug),
    page: `${siteUrl}/logos/${logo.slug}`,
  };
}

const VARIANTS = ["icon", "icon-dark", "icon-mono", "wordmark", "wordmark-dark"] as const;

/**
 * Every tool only reads the bundled catalog: nothing is written, the same call
 * returns the same result, and no outside service is reached. Declaring it lets
 * MCP clients (Claude, ChatGPT) and trust indexes treat the tools as safe reads.
 */
const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } as const;

/** Logoforge MCP server — reachable at /mcp (streamable HTTP). Read-only, no auth. */
export const mcpHandler = createMcpHandler(
  (server) => {
    server.tool(
      "search_logos",
      "Search Logoforge's developer brand logos by name, alias or category. Returns slugs to use with the other tools.",
      {
        query: z.string().min(1).describe("Brand name, e.g. stripe, next.js, postgres"),
        category: z.string().optional().describe("Category slug from list_categories, e.g. ai"),
        limit: z.number().int().min(1).max(50).optional(),
      },
      READ_ONLY,
      async ({ query, category, limit }) => {
        const items = category ? catalog().filter((i) => i.categories.includes(category)) : catalog();
        const hits = searchCatalog(items, query).slice(0, limit ?? 10);
        if (hits.length === 0) {
          return text(`No logo matches "${query}". Request it: ${siteUrl} (GitHub issue link in the gallery).`);
        }
        return text(hits.map((h) => summary(h.slug)));
      },
    );

    server.tool(
      "list_categories",
      "List logo categories with how many logos each holds.",
      {},
      READ_ONLY,
      async () => text(categories.filter((c) => c.count > 0).map(({ slug, name, count }) => ({ slug, name, count }))),
    );

    server.tool(
      "get_logo",
      "Get one logo's details: variants, brand color, SVG URLs, React component name, usage and the shadcn install command.",
      { slug: z.string().describe("Logo slug, e.g. stripe") },
      READ_ONLY,
      async ({ slug }) => {
        const logo = getLogo(slug);
        if (!logo) return text(`Unknown logo "${slug}". Use search_logos first.`);
        const name = componentName(slug);
        return text({
          ...summary(slug),
          svg: Object.fromEntries(logo.variants.map((v) => [v, `${siteUrl}/logos/${slug}/${v}.svg`])),
          usage: [
            `import { ${name} } from "@/components/logos/${slug}";`,
            `<${name} className="size-8" />`,
            ...(logo.variants.includes("icon-mono") ? [`<${name} variant="mono" />`] : []),
            ...(logo.variants.includes("wordmark") ? [`<${name} type="wordmark" className="h-6 w-auto" />`] : []),
          ].join("\n"),
          setup: `@logoforge is in the official shadcn registry directory: no setup needed. On an older shadcn CLI, add to components.json once: { "registries": { "@logoforge": "${siteUrl}/r/{name}.json" } }`,
          trademark: `${logo.name} is a trademark of its respective owner; use it to refer to the product.`,
        });
      },
    );

    server.tool(
      "get_logo_svg",
      "Get the raw, optimized SVG markup of one logo variant, ready to paste inline in HTML, JSX, Vue or Svelte, or to save as a .svg file. Use it for non-React stacks or a single file; for React prefer get_logo_component. Call get_logo first to see which variants a logo has: unavailable variants return an error listing the available ones.",
      {
        slug: z.string().describe("Logo slug from search_logos, e.g. stripe"),
        variant: z
          .enum(VARIANTS)
          .optional()
          .describe(
            "icon (brand colors, default) · icon-dark (for dark backgrounds) · icon-mono (single color, currentColor) · wordmark / wordmark-dark (full lockup with the name)",
          ),
      },
      READ_ONLY,
      async ({ slug, variant }) => {
        const logo = getLogo(slug);
        if (!logo) return text(`Unknown logo "${slug}". Use search_logos first.`);
        const v = (variant ?? "icon") as Variant;
        if (!logo.variants.includes(v)) {
          return text(`"${slug}" has no ${v} variant. Available: ${logo.variants.join(", ")}.`);
        }
        return text(
          (await readFile(path.join(process.cwd(), "logos-data", "logos", slug, `${v}.svg`), "utf-8")).trim(),
        );
      },
    );

    server.tool(
      "build_logo_cloud",
      "Build a \"Trusted by\" logo cloud section: returns the React code (components/logo-cloud.tsx), a one-command shadcn install that also installs every logo, and a link to tweak it in the visual builder.",
      {
        logos: z.array(z.string()).min(CLOUD_MIN).max(CLOUD_MAX).describe("Logo slugs, in display order (use search_logos)"),
        layout: z.enum(["grid", "marquee", "bento"]).optional().describe("Defaults to grid"),
        style: z.enum(["gray", "color"]).optional().describe("gray = mono in muted text color (default); color = brand colors"),
        names: z.boolean().optional().describe("Show brand names next to logos"),
        heading: z.string().max(80).optional().describe(`Defaults to "${DEFAULT_HEADING}"; "" for none`),
      },
      READ_ONLY,
      async ({ logos: slugs, layout, style, names, heading }) => {
        const unknown = slugs.filter((s) => !getLogo(s));
        if (unknown.length) return text(`Unknown logos: ${unknown.join(", ")}. Use search_logos to find slugs.`);
        const config: CloudConfig = {
          logos: [...new Set(slugs)],
          layout: layout ?? "grid",
          style: style ?? "gray",
          names: names ?? false,
          heading: heading ?? DEFAULT_HEADING,
        };
        const items = config.logos.map((s) => {
          const logo = getLogo(s)!;
          return { slug: s, name: logo.name, variants: logo.variants };
        });
        return text({
          install: cloudInstallCommand(siteUrl, config),
          builder: `${siteUrl}/cloud?${cloudQuery(config)}`,
          file: "components/logo-cloud.tsx",
          usage: ['import { LogoCloud } from "@/components/logo-cloud";', "", "<LogoCloud />"].join("\n"),
          code: cloudCode(config, items),
        });
      },
    );

    server.tool(
      "get_logo_component",
      "Get the full TypeScript source of a logo's React component (what `shadcn add @logoforge/<slug>` installs into components/logos/<slug>.tsx).",
      { slug: z.string() },
      READ_ONLY,
      async ({ slug }) => {
        if (!getLogo(slug)) return text(`Unknown logo "${slug}". Use search_logos first.`);
        return text(await readComponentSource(slug));
      },
    );
  },
  { serverInfo: { name: "logoforge", version: "1.0.0" } },
  { basePath: "/mcp" },
);
