import { ImageResponse } from "next/og";

import { BrandMark } from "@/components/brand-mark";
import { geistFonts } from "@/lib/og-font";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const pill = {
  display: "flex",
  padding: "8px 18px",
  border: "1px solid #27272a",
  borderRadius: "999px",
} as const;

const pills = ["SVG · React · shadcn", "Logo cloud builder", "MCP server"];

export default async function OpengraphImage() {
  const fonts = await geistFonts(
    `${siteConfig.name}${siteConfig.tagline}`,
    `${siteConfig.description}${pills.join("")}`,
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          padding: "72px",
          color: "#fafafa",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <BrandMark width={64} height={64} color="#fafafa" />
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.02em" }}>
            {siteConfig.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            {siteConfig.tagline}
          </div>
          <div style={{ fontSize: 30, color: "#a1a1aa", lineHeight: 1.3 }}>
            {siteConfig.description}
          </div>
        </div>

        {/* The logo count pill joins in phase 3, read from the manifest. */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: 24, color: "#a1a1aa" }}>
          {pills.map((label) => (
            <div key={label} style={pill}>
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
