import type { NextConfig } from "next";

/**
 * Logos and other public images are served with `max-age=0` by default, so every page view
 * asked Vercel again for each of the hundreds of SVGs on screen — on the Hobby plan that eats
 * the 1,000,000 CDN requests a month (75 % reached on 2026-10-07). They change rarely: browsers
 * keep them a week, then refresh them in the background.
 */
const cachedForAWeek = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }];

const nextConfig: NextConfig = {
  // The MCP server reads any logo's SVG or component source at request time
  // (everything else is prerendered): ship those files with its function.
  outputFileTracingIncludes: {
    "/mcp": ["./logos-data/logos/**/*.svg", "./logos-data/components/**/*.tsx"],
  },
  async headers() {
    return [
      { source: "/logos/:slug/:file.svg", headers: cachedForAWeek },
      { source: "/sponsors/:path*", headers: cachedForAWeek },
      { source: "/shoutouts/:path*", headers: cachedForAWeek },
    ];
  },
};

export default nextConfig;
