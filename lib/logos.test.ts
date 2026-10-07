import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { featured } from "./featured";
import { catalog, categories, getCategory, getLogo, logos, logosInCategory, relatedLogos } from "./logos";

const LOGOS_DIR = path.join(process.cwd(), "logos-data", "logos");

describe("logo catalog", () => {
  it("has the 971+ logos, each slug unique and kebab-case", () => {
    expect(logos.length).toBeGreaterThanOrEqual(971);
    const slugs = logos.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it("every declared variant has its SVG file, and no file is left undeclared", () => {
    const missing: string[] = [];
    for (const logo of logos) {
      for (const v of logo.variants) if (!existsSync(path.join(LOGOS_DIR, logo.slug, `${v}.svg`))) missing.push(`${logo.slug}/${v}`);
    }
    expect(missing).toEqual([]);

    const declared = new Set(logos.flatMap((l) => l.variants.map((v) => `${l.slug}/${v}.svg`)));
    const orphans = readdirSync(LOGOS_DIR).flatMap((slug) =>
      readdirSync(path.join(LOGOS_DIR, slug)).map((f) => `${slug}/${f}`).filter((f) => f.endsWith(".svg") && !declared.has(f)),
    );
    expect(orphans).toEqual([]);
  });

  it("every logo has an icon (or a mono), a known category, and a source per variant", () => {
    const known = new Set(categories.map((c) => c.slug));
    for (const logo of logos) {
      expect(logo.variants.some((v) => v === "icon" || v === "icon-mono"), logo.slug).toBe(true);
      expect(logo.categories.length, logo.slug).toBeGreaterThan(0);
      for (const c of logo.categories) expect(known.has(c), `${logo.slug}: ${c}`).toBe(true);
      for (const v of logo.variants) expect(logo.sources[v], `${logo.slug}/${v}`).toBeTruthy();
    }
  });

  it("brand colours are valid hex codes when present", () => {
    for (const logo of logos) if (logo.hex !== null) expect(logo.hex, logo.slug).toMatch(/^#?[0-9a-fA-F]{6}$/);
  });

  it("finds a logo and a category by slug", () => {
    expect(getLogo("stripe")?.name).toBe("Stripe");
    expect(getLogo("does-not-exist")).toBeUndefined();
    const ai = getCategory("ai");
    expect(ai?.count).toBe(logos.filter((l) => l.categories.includes("ai")).length);
    expect(logosInCategory("ai").every((l) => l.categories.includes("ai"))).toBe(true);
  });

  it("the gallery lists featured logos first, in their order, then alphabetically", () => {
    const items = catalog();
    expect(items).toHaveLength(logos.length);
    const known = featured.filter((s) => getLogo(s));
    expect(items.slice(0, known.length).map((i) => i.slug)).toEqual(known);
    const rest = items.slice(known.length).map((i) => i.name);
    expect(rest).toEqual([...rest].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" })));
  });

  it("the gallery list carries no server-only data (sources, URLs)", () => {
    const item = catalog()[0] as Record<string, unknown>;
    expect(Object.keys(item).sort()).toEqual(["aliases", "categories", "hex", "name", "slug", "variants"]);
  });

  it("related logos share a category and never include the logo itself", () => {
    const stripe = getLogo("stripe")!;
    const related = relatedLogos(stripe, 8);
    expect(related.length).toBeGreaterThan(0);
    expect(related.length).toBeLessThanOrEqual(8);
    for (const r of related) {
      expect(r.slug).not.toBe("stripe");
      expect(r.categories.some((c) => stripe.categories.includes(c))).toBe(true);
    }
  });
});
