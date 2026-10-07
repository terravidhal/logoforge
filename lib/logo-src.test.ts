import { afterEach, describe, expect, it, vi } from "vitest";

async function load(cdn: string) {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_LOGOS_CDN", cdn);
  return (await import("./logo-src")).logoSrc;
}

afterEach(() => vi.unstubAllEnvs());

describe("where logos are displayed from", () => {
  it("serves the site's own files when no CDN was confirmed at build time", async () => {
    const logoSrc = await load("");
    expect(logoSrc("stripe", "icon")).toBe("/logos/stripe/icon.svg");
  });

  it("serves jsDelivr, pinned to the logos commit, once the build confirmed it", async () => {
    const base = "https://cdn.jsdelivr.net/gh/terravidhal/logoforge@d7d77f41925459b84efb72edf64af43df6329e46/logos";
    const logoSrc = await load(base);
    expect(logoSrc("stripe", "icon-dark")).toBe(`${base}/stripe/icon-dark.svg`);
  });
});
