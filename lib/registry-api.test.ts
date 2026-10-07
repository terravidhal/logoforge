import { registryItemSchema, registrySchema } from "shadcn/schema";
import { describe, expect, it } from "vitest";

import { GET as apiLogoRoute } from "@/app/api/logos/[slug]/route";
import { GET as registryItemRoute } from "@/app/r/[item]/route";
import { apiIndex, apiLogo } from "./api";
import { getLogo, logos } from "./logos";
import { buildRegistryItem, registriesSnippet, registryIndex } from "./registry";

const SITE = "https://logoforge.terravidhal.me";
const params = <T>(p: T) => ({ params: Promise.resolve(p) });

describe("shadcn registry", () => {
  it("the index is valid against shadcn's own schema and lists every logo once", () => {
    const index = registryIndex();
    expect(registrySchema.safeParse(index).success).toBe(true);
    expect(index.name).toBe("logoforge");
    expect(index.items.map((i) => i.name)).toEqual(logos.map((l) => l.slug));
    // the index lists paths only: component sources live in each item
    expect(index.items.every((i) => i.files.every((f) => !("content" in f)))).toBe(true);
  });

  it("an item is valid, installs components/logos/<slug>.tsx and carries the component source", async () => {
    const item = (await buildRegistryItem("stripe"))!;
    expect(registryItemSchema.safeParse(item).success).toBe(true);
    expect(item.files[0].target).toBe("components/logos/stripe.tsx");
    expect(item.files[0].content).toContain("StripeLogo");
    expect(item.dependencies).toEqual([]);
    expect(await buildRegistryItem("does-not-exist")).toBeNull();
  });

  it("every logo has a component file the registry can serve", async () => {
    const failures: string[] = [];
    for (const logo of logos) {
      const item = await buildRegistryItem(logo.slug).catch(() => null);
      if (!item?.files[0].content) failures.push(logo.slug);
    }
    expect(failures).toEqual([]);
  });

  it("the route serves /r/<slug>.json, and a clear 404 otherwise", async () => {
    const ok = await registryItemRoute(new Request(`${SITE}/r/stripe.json`), params({ item: "stripe.json" }));
    expect(ok.status).toBe(200);
    expect(ok.headers.get("access-control-allow-origin")).toBe("*");
    expect((await ok.json()).name).toBe("stripe");

    for (const item of ["nope.json", "stripe"]) {
      const res = await registryItemRoute(new Request(`${SITE}/r/${item}`), params({ item }));
      expect(res.status).toBe(404);
    }
  });

  it("the components.json snippet points @logoforge at the site", () => {
    expect(JSON.parse(registriesSnippet())).toEqual({ registries: { "@logoforge": `${SITE}/r/{name}.json` } });
  });
});

describe("public JSON API", () => {
  it("a logo gives absolute URLs that clients can use as-is", () => {
    const stripe = apiLogo(getLogo("stripe")!);
    expect(stripe.page).toBe(`${SITE}/logos/stripe`);
    expect(stripe.registry).toBe(`${SITE}/r/stripe.json`);
    expect(stripe.install).toBe("npx shadcn@latest add @logoforge/stripe");
    expect(Object.keys(stripe.svg)).toEqual(getLogo("stripe")!.variants);
    for (const url of Object.values(stripe.svg)) expect(url).toMatch(new RegExp(`^${SITE}/logos/stripe/[a-z-]+\\.svg$`));
  });

  it("the index counts every logo and only non-empty categories", () => {
    const index = apiIndex();
    expect(index.count).toBe(logos.length);
    expect(index.logos).toHaveLength(logos.length);
    expect(index.categories.every((c) => c.count > 0)).toBe(true);
  });

  it("/api/logos/<slug>.json adds sources and licences, open to any origin", async () => {
    const res = await apiLogoRoute(new Request(`${SITE}/api/logos/stripe.json`), params({ slug: "stripe.json" }));
    expect(res.status).toBe(200);
    expect(res.headers.get("access-control-allow-origin")).toBe("*");
    const body = await res.json();
    expect(body.slug).toBe("stripe");
    expect(Object.values(body.sources).every((s) => (s as { license: string }).license)).toBe(true);

    const missing = await apiLogoRoute(new Request(`${SITE}/api/logos/nope.json`), params({ slug: "nope.json" }));
    expect(missing.status).toBe(404);
  });
});
