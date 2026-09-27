import { NextResponse } from "next/server";

import { API_HEADERS, apiIndex } from "@/lib/api";

export const dynamic = "force-static";

/** GET /api/logos.json — every logo with its SVG URLs, component and install command. */
export function GET() {
  return NextResponse.json(apiIndex(), { headers: API_HEADERS });
}
