import "server-only";

import categoriesData from "@/logos-data/data/categories.json";
import logosData from "@/logos-data/data/logos.json";
import { featured } from "@/lib/featured";

/**
 * The logo set, read from the generated manifest (logos-data/data/logos.json).
 * Server-only: the full records (sources, URLs) never ship to the browser —
 * client components get the slim `CatalogItem` list instead.
 */

export type Variant = "icon" | "icon-dark" | "icon-mono" | "wordmark" | "wordmark-dark";

export type Source = { origin: string; file?: string; url: string; license: string };

export type Logo = {
  slug: string;
  name: string;
  aliases: string[];
  categories: string[];
  hex: string | null;
  url: string | null;
  guidelines: string | null;
  variants: Variant[];
  sources: Partial<Record<Variant, Source>>;
};

/** What the gallery needs in the browser — nothing more. */
export type CatalogItem = {
  slug: string;
  name: string;
  aliases: string[];
  categories: string[];
  hex: string | null;
  variants: Variant[];
};

export type Category = { slug: string; name: string; count: number };

export const logos = logosData.logos as Logo[];
const bySlug = new Map(logos.map((logo) => [logo.slug, logo]));

export function getLogo(slug: string) {
  return bySlug.get(slug);
}

export const categories: Category[] = (categoriesData as { slug: string; name: string }[]).map(
  (c) => ({ ...c, count: logos.filter((l) => l.categories.includes(c.slug)).length }),
);

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function logosInCategory(slug: string) {
  return galleryOrder(logos.filter((l) => l.categories.includes(slug)));
}

/** Gallery order: featured first (in their order), then alphabetical. */
function galleryOrder(list: Logo[]) {
  const rank = new Map(featured.map((slug, i) => [slug, i]));
  return [...list].sort(
    (a, b) =>
      (rank.get(a.slug) ?? Infinity) - (rank.get(b.slug) ?? Infinity) ||
      a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
  );
}

export function catalog(): CatalogItem[] {
  return galleryOrder(logos).map(({ slug, name, aliases, categories: cats, hex, variants }) => ({
    slug,
    name,
    aliases,
    categories: cats,
    hex,
    variants,
  }));
}

/** Logos sharing the most categories with this one (stable, deterministic). */
export function relatedLogos(logo: Logo, limit = 12) {
  return logos
    .filter((l) => l.slug !== logo.slug)
    .map((l) => ({ l, score: l.categories.filter((c) => logo.categories.includes(c)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.l.name.localeCompare(b.l.name))
    .slice(0, limit)
    .map((x) => x.l);
}

/** Public URL of a variant file (served from public/logos). */
export function variantPath(slug: string, variant: Variant) {
  return `/logos/${slug}/${variant}.svg`;
}

/** Human label for a source origin, e.g. "gilbarbara/logos (dark: auto)". */
export function sourceLabel(source: Source) {
  return source.origin
    .replace("simple-icons", "Simple Icons")
    .replace("gilbarbara/logos", "gilbarbara/logos");
}
