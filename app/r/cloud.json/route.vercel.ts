import { NextResponse } from "next/server";

import { CLOUD_ITEM_HEADERS, cloudItem } from "@/lib/cloud-item";

// The query string is the config: rendered per request (the static [item]
// route can't see query params).
export const dynamic = "force-dynamic";

/** The logo cloud registry item (lib/cloud-item.ts), on Vercel. */
export function GET(request: Request) {
  return NextResponse.json(cloudItem(new URL(request.url)), { headers: CLOUD_ITEM_HEADERS });
}
