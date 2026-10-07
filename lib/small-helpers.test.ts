import { describe, expect, it } from "vitest";

import { displayColor } from "./color";
import { componentName, installCommand } from "./component-name";
import { catalog } from "./logos";
import { normalize, searchCatalog } from "./search";
import { activeSponsors, sponsors } from "./sponsors";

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
    const until = sponsors[0].until;
    expect(activeSponsors(new Date(`${until}T12:00:00Z`))).toContainEqual(sponsors[0]);
    const after = new Date(new Date(`${until}T00:00:00Z`).getTime() + 2 * 86_400_000);
    expect(activeSponsors(after)).not.toContainEqual(sponsors[0]);
  });

  it("every sponsor has a link, a logo and a valid date", () => {
    for (const s of sponsors) {
      expect(s.url).toMatch(/^https:\/\//);
      expect(s.logo).toMatch(/^\/(sponsors|logos)\//);
      expect(Number.isNaN(Date.parse(s.until))).toBe(false);
    }
  });
});
