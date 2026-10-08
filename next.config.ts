import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

import type { NextConfig } from "next";

/**
 * Logos and other public images are served with `max-age=0` by default, so every page view
 * asked Vercel again for each of the hundreds of SVGs on screen — on the Hobby plan that eats
 * the 1,000,000 CDN requests a month (75 % reached on 2026-10-07). They change rarely: browsers
 * keep them a week, then refresh them in the background.
 */
const cachedForAWeek = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }];

/** The commit of the logos-data submodule, however the checkout exposes it. */
function logosCommit(): string | undefined {
  const attempts = [
    () => execSync("git -C logos-data rev-parse HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString(),
    () => execSync("git ls-tree HEAD logos-data", { stdio: ["ignore", "pipe", "ignore"] }).toString().split(/\s+/)[2],
    () => readFileSync(".git/modules/logos-data/HEAD", "utf8"),
  ];
  for (const attempt of attempts) {
    try {
      const sha = attempt()?.trim();
      if (sha && /^[0-9a-f]{40}$/.test(sha)) return sha;
    } catch {}
  }
  return undefined;
}

/**
 * Production builds display logos from jsDelivr (see lib/logo-src.ts), but only once a real file
 * of that exact commit answers — a commit not pushed to the public repo keeps the local files.
 */
async function logosCdn(): Promise<string> {
  if (process.env.NODE_ENV !== "production" || process.env.LOGOS_CDN === "off") return "";
  const sha = logosCommit();
  if (!sha) return "";
  const base = `https://cdn.jsdelivr.net/gh/terravidhal/logoforge@${sha}/logos`;
  try {
    const res = await fetch(`${base}/stripe/icon.svg`, { method: "HEAD", signal: AbortSignal.timeout(8000) });
    if (res.ok) {
      console.log(`✓ logos displayed from jsDelivr @${sha.slice(0, 7)}`);
      return base;
    }
  } catch {}
  console.warn("⚠ jsDelivr check failed: logos stay on /logos/…");
  return "";
}

/**
 * Cloudflare Pages build (`npm run build:cf` → scripts/build-cf.mts, docs/10-MIGRATION-CLOUDFLARE.md): the whole site as
 * static files in out/, served free with no request limit. The two dynamic routes (/mcp,
 * /r/cloud.json) are `route.vercel.ts` files, only seen by the Vercel build; on Cloudflare they
 * are answered by the Worker built from cloudflare/worker.ts. Headers and redirects go to the
 * _headers / _redirects files written by scripts/build-cf.mts.
 */
const CF = process.env.CF_EXPORT === "1";

export default async function config(): Promise<NextConfig> {
  if (CF) {
    return {
      output: "export",
      distDir: "out", // with output: "export", the export itself is written here
      pageExtensions: ["tsx", "ts"],
      images: { unoptimized: true },
      env: { NEXT_PUBLIC_LOGOS_CDN: await logosCdn(), NEXT_PUBLIC_HOST: "cloudflare" },
    };
  }
  return {
    // route.vercel.ts: the dynamic routes, served by Vercel functions (see CF above)
    pageExtensions: ["tsx", "ts", "vercel.ts"],
    // e2e tests build into their own folder, so they never clobber a dev or production build
    distDir: process.env.E2E_DIST_DIR || ".next",
    env: { NEXT_PUBLIC_LOGOS_CDN: await logosCdn() },
    // The MCP server reads any logo's SVG or component source at request time
    // (everything else is prerendered): ship those files with its function.
    outputFileTracingIncludes: {
      "/mcp": ["./logos-data/logos/**/*.svg", "./logos-data/components/**/*.tsx"],
    },
    // Old links to the preview image (newsletters, directories) go to its jsDelivr copy;
    // permanent, so browsers remember it and stop asking Vercel.
    async redirects() {
      return [
        {
          source: "/opengraph-image",
          destination: "https://cdn.jsdelivr.net/gh/terravidhal/logoforge@a7277c36d4e39dc3a66054f0623a3e9cc0f829d9/og/logoforge.png",
          permanent: true,
        },
      ];
    },
    async headers() {
      return [
        { source: "/logos/:slug/:file.svg", headers: cachedForAWeek },
        { source: "/sponsors/:path*", headers: cachedForAWeek },
        { source: "/shoutouts/:path*", headers: cachedForAWeek },
      ];
    },
  };
}
