import { ImageResponse } from "next/og";

import { BrandMark } from "@/components/brand-mark";

// Built once (also for the static Cloudflare export, scripts/build-cf.mts).
export const dynamic = "force-static";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
        }}
      >
        <BrandMark width={104} height={104} color="#fafafa" />
      </div>
    ),
    size,
  );
}
