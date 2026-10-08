import { NextResponse } from "next/server";

import { logos } from "@/lib/logos";
import { buildRegistryItem } from "@/lib/registry";

// Built once (also for the static Cloudflare export, scripts/build-cf.mts).
export const dynamic = "force-static";
/** Prerendered at build time: one static JSON file per logo. */
export function generateStaticParams() {
  return logos.map((logo) => ({ item: `${logo.slug}.json` }));
}

/**
 * shadcn registry item: /r/<slug>.json — installs components/logos/<slug>.tsx.
 *   npx shadcn@latest add @logoforge/<slug>
 */
export async function GET(_request: Request, { params }: { params: Promise<{ item: string }> }) {
  const { item } = await params;
  const slug = item.endsWith(".json") ? item.slice(0, -".json".length) : "";
  const registryItem = slug ? await buildRegistryItem(slug) : null;
  if (!registryItem) {
    return NextResponse.json({ error: "unknown logo", hint: "See /r/registry.json" }, { status: 404 });
  }
  return NextResponse.json(registryItem, {
    headers: { "Access-Control-Allow-Origin": "*" },
  });
}
