import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";

import { getLogo } from "@/lib/logos";

export { displayColor } from "@/lib/color";

/**
 * Landing data, read from the generated set: each entry carries its mono SVG
 * (currentColor) so sections can tint it — brand color, muted, or on hover.
 */
export type LandingLogo = {
  slug: string;
  title: string;
  hex: string;
  /** Mono SVG markup (paints with currentColor). */
  svg: string;
  /** Full-color icon SVG markup. */
  colorSvg: string;
};

const read = (slug: string, variant: string) =>
  readFileSync(path.join(process.cwd(), "logos-data", "logos", slug, `${variant}.svg`), "utf-8").trim();

function pick(slugs: string[]): LandingLogo[] {
  return slugs.flatMap((slug) => {
    const logo = getLogo(slug);
    if (!logo || !logo.variants.includes("icon-mono")) return [];
    return [
      {
        slug,
        title: logo.name,
        hex: logo.hex ?? "#71717a",
        svg: read(slug, "icon-mono"),
        colorSvg: read(slug, "icon"),
      },
    ];
  });
}

export function getLandingLogo(slug: string) {
  return pick([slug])[0];
}

/** The hero wall — ordered to scatter colors and shapes. */
export const heroLogos = pick([
  "react", "stripe", "vercel", "supabase", "figma", "docker",
  "tailwindcss", "github", "claude", "postgresql", "vite", "linear",
  "nodejs", "cloudflare", "typescript", "astro", "clerk", "mongodb",
  "python", "svelte", "prisma", "redis", "discord", "go",
  "kubernetes", "notion", "firebase", "sentry", "bun", "turborepo",
  "nuxt", "netlify", "hugging-face", "drizzle", "gitlab", "paypal",
]);

export const marqueeTop = pick([
  "nextjs", "react", "typescript", "tailwindcss", "shadcn-ui", "vite",
  "astro", "svelte", "nuxt", "remix", "nodejs", "bun", "python", "go",
]);

export const marqueeBottom = pick([
  "vercel", "netlify", "cloudflare", "supabase", "postgresql", "mongodb",
  "redis", "prisma", "drizzle", "stripe", "paypal", "clerk", "resend", "sentry",
]);

export const cloudPreview = pick([
  "vercel", "stripe", "linear", "notion", "supabase", "figma", "github", "discord",
]);

export const mcpClients = pick(["claude", "cursor", "windsurf"]);
