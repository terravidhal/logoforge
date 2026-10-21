import { describe, expect, it } from "vitest";

import { displayColor } from "./color";
import { componentName, installCommand } from "./component-name";
import { catalog } from "./logos";
import { normalize, searchCatalog } from "./search";
import { activeSponsors, gallerySponsors, houseProducts, sponsors } from "./sponsors";

describe("search", () => {
  it("treats Next.js, next-js and nextjs alike, and ignores accents", () => {
    expect(normalize("Next.js")).toBe("nextjs");
    expect(normalize("next-js")).toBe("nextjs");
    expect(normalize("Télécom")).toBe("telecom");
    expect(normalize("C#")).toBe("c#");
  });

  it("ranks the exact name first", () => {
    const items = catalog();
    expect(searchCatalog(items, "stripe")[0].slug).toBe("stripe");
    expect(searchCatalog(items, "next.js")[0].slug).toBe("nextjs");
    expect(searchCatalog(items, "  ")).toHaveLength(items.length);
    expect(searchCatalog(items, "zzzz-no-such-brand")).toEqual([]);
  });

  it("matches aliases and categories", () => {
    const items = catalog();
    const withAlias = items.find((i) => i.aliases.length > 0)!;
    expect(searchCatalog(items, withAlias.aliases[0]).map((i) => i.slug)).toContain(withAlias.slug);
    expect(searchCatalog(items, "ai").length).toBeGreaterThan(5);
  });
});

describe("component names and install command", () => {
  it("builds PascalCase React names, prefixed when they start with a digit", () => {
    expect(componentName("google-cloud")).toBe("GoogleCloudLogo");
    expect(componentName("1password")).toBe("Logo1password");
    expect(installCommand("stripe")).toBe("npx shadcn@latest add @logoforge/stripe");
  });

  it("gives every logo a distinct, valid component name", () => {
    const names = catalog().map((i) => componentName(i.slug));
    expect(new Set(names).size).toBe(names.length);
    for (const n of names) expect(n).toMatch(/^[A-Z][A-Za-z0-9]*$/);
  });
});

describe("brand colour on the page", () => {
  it("falls back to the text colour for near-black brands", () => {
    expect(displayColor(null)).toBe("currentColor");
    expect(displayColor("#000000")).toBe("currentColor");
    expect(displayColor("#635BFF")).toBe("#635BFF");
  });
});

describe("sponsors", () => {
  it("shows a card up to and including its last day, then hides it", () => {
    const card = { ...houseProducts[0], name: "Acme", until: "2026-11-01" };
    sponsors.push(card);
    try {
      expect(activeSponsors(new Date("2026-11-01T12:00:00Z"))).toContainEqual(card);
      expect(activeSponsors(new Date("2026-11-03T00:00:00Z"))).not.toContainEqual(card);
    } finally {
      sponsors.pop();
    }
  });

  it("shows every in-house product, with the 'your brand here' card in the first row", () => {
    const today = gallerySponsors(new Date("2026-10-21T12:00:00Z"));
    for (const p of houseProducts) expect(today).toContainEqual(p);
    expect(today.indexOf(undefined)).toBe(Math.min(2, houseProducts.length));
    expect(today.length).toBeLessThanOrEqual(16);
  });

  it("changes the order of in-house products from one day to the next", () => {
    if (houseProducts.length < 2) return;
    const today = gallerySponsors(new Date("2026-10-21T12:00:00Z"));
    const tomorrow = gallerySponsors(new Date("2026-10-22T12:00:00Z"));
    expect(tomorrow[0]).not.toEqual(today[0]);
  });

  it("puts a paid sponsor first and drops the invitation", () => {
    const card = { ...houseProducts[0], name: "Acme", until: "2099-01-01" };
    sponsors.push(card);
    try {
      expect(gallerySponsors()[0]).toEqual(card);
      expect(gallerySponsors()).not.toContain(undefined);
    } finally {
      sponsors.pop();
    }
  });

  it("every sponsor has a link, a logo and a valid date", () => {
    for (const s of [...sponsors, ...houseProducts]) {
      expect(s.url).toMatch(/^https:\/\//);
      expect(s.logo).toMatch(/^\/(sponsors|logos)\//);
      expect(Number.isNaN(Date.parse(s.until))).toBe(false);
    }
  });
});
