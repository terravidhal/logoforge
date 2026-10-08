import { NextResponse } from "next/server";

import { API_HEADERS, apiLogo } from "@/lib/api";
import { getLogo, logos } from "@/lib/logos";

// Built once (also for the static Cloudflare export, scripts/build-cf.mts).
export const dynamic = "force-static";

export function generateStaticParams() {
  return logos.map((logo) => ({ slug: `${logo.slug}.json` }));
}

/** GET /api/logos/<slug>.json — one logo, including the source and licence of each file. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const logo = getLogo(slug.replace(/\.json$/, ""));
  if (!logo) return NextResponse.json({ error: "unknown logo" }, { status: 404, headers: API_HEADERS });
  return NextResponse.json({ ...apiLogo(logo), sources: logo.sources }, { headers: API_HEADERS });
}
