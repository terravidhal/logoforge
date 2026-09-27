import { NextResponse } from "next/server";

import { registryIndex } from "@/lib/registry";

export const dynamic = "force-static";

/** shadcn registry index — every logo, paths only (content is in /r/<slug>.json). */
export function GET() {
  return NextResponse.json(registryIndex(), {
    headers: { "Access-Control-Allow-Origin": "*" },
  });
}
