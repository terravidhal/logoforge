import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { BrandMark } from "@/components/brand-mark";
import { getLogo, logos } from "@/lib/logos";
import { geistAscii } from "@/lib/og-font";

// Built once (also for the static Cloudflare export, scripts/build-cf.mts).
export const dynamic = "force-static";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Logo on Logoforge";

export function generateStaticParams() {
  return logos.map((logo) => ({ slug: logo.slug }));
}

/** Per-logo share card: the logo on the blueprint grid, dark theme. */
export default async function LogoOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const logo = getLogo(slug)!;
  const file = logo.variants.includes("icon-dark") ? "icon-dark" : "icon";
  const svg = await readFile(path.join(process.cwd(), "logos-data", "logos", slug, `${file}.svg`));
  const src = `data:image/svg+xml;base64,${svg.toString("base64")}`;
  const [bold, regular] = await Promise.all([geistAscii(700), geistAscii(400)]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0a0a0a",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          color: "#fafafa",
          fontFamily: "Geist",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <BrandMark width={44} height={44} color="#fafafa" />
            <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>Logoforge</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05, maxWidth: 620 }}>
              {`${logo.name} logo`}
            </div>
            <div style={{ fontSize: 28, color: "#a1a1aa" }}>SVG · React · shadcn · free</div>
          </div>
        </div>
        <div
          style={{
            width: 400,
            height: 400,
            alignSelf: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #27272a",
            borderRadius: 32,
            background: "#111113",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by Satori */}
          <img src={src} alt="" width={240} height={240} style={{ objectFit: "contain" }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: await bold, weight: 700, style: "normal" },
        { name: "Geist", data: await regular, weight: 400, style: "normal" },
      ],
    },
  );
}
