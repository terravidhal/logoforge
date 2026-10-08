/**
 * Logoforge for Cloudflare Pages (docs/10-MIGRATION-CLOUDFLARE.md) — `npm run build:cf`:
 *
 *   1. the whole site as static files in out/ (next build with CF_EXPORT=1, see next.config.ts);
 *   2. _headers and _redirects: what next.config.ts headers() / redirects() do on Vercel;
 *   3. out/_worker.js: the two dynamic routes (/mcp, /r/cloud.json), bundled from cloudflare/worker.ts;
 *   4. _routes.json: only those two paths run the Worker — every other request is a free static file;
 *   5. the page prefetch files renamed to the URLs the browser asks for (see flattenPrefetch).
 *
 * Logos are served by the site itself (LOGOS_CDN=off): on Cloudflare static files are free and
 * unlimited, jsDelivr was only there to spare the Vercel quota.
 *
 * The Vercel build (`npm run build`) is untouched.
 */
import { execSync } from "node:child_process";
import { mkdirSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

import { build } from "esbuild";

const out = path.join(process.cwd(), "out");
// The public address (install commands, registry URLs, sitemap): the production domain unless set.
process.env.NEXT_PUBLIC_SITE_URL ||= "https://logoforge.terravidhal.me";
const OG = "https://cdn.jsdelivr.net/gh/terravidhal/logoforge@a7277c36d4e39dc3a66054f0623a3e9cc0f829d9/og/logoforge.png";

execSync("npx tsx scripts/sync-logos.ts", { stdio: "inherit" });
rmSync(out, { recursive: true, force: true });
execSync("npx next build", { stdio: "inherit", env: { ...process.env, CF_EXPORT: "1", NODE_ENV: "production", LOGOS_CDN: "off" } });

/**
 * Next writes a page's prefetch data as  logos/stripe/__next.logos/$d$slug/__PAGE__.txt
 * but the browser asks for          logos/stripe/__next.logos.$d$slug.__PAGE__.txt
 * (Vercel maps one to the other; static hosting does not). Rename to the requested form.
 */
function flattenPrefetch(dir: string) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (!name.startsWith("__next.")) {
      flattenPrefetch(full);
      continue;
    }
    const move = (sub: string, prefix: string) => {
      for (const f of readdirSync(sub)) {
        const p = path.join(sub, f);
        if (statSync(p).isDirectory()) move(p, `${prefix}.${f}`);
        else renameSync(p, path.join(dir, `${prefix}.${f}`));
      }
    };
    move(full, name);
    rmSync(full, { recursive: true, force: true });
  }
}
flattenPrefetch(out);
mkdirSync(out, { recursive: true });

// Same cache rules as next.config.ts headers(): logos and sponsor images rarely change.
const week = "Cache-Control: public, max-age=604800, stale-while-revalidate=86400";
writeFileSync(
  path.join(out, "_headers"),
  [
    "/logos/*.svg", // a splat with an extension: the SVGs only, not the /logos/<slug> pages
    `  ${week}`,
    "/sponsors/*",
    `  ${week}`,
    "/shoutouts/*",
    `  ${week}`,
    "/_next/static/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/api/*",
    "  Access-Control-Allow-Origin: *",
    "/r/*",
    "  Access-Control-Allow-Origin: *",
    "",
  ].join("\n"),
);
writeFileSync(path.join(out, "_redirects"), `/opengraph-image ${OG} 301\n`);

await build({
  entryPoints: ["cloudflare/worker.ts"],
  outfile: path.join(out, "_worker.js"),
  bundle: true,
  format: "esm",
  platform: "browser",
  conditions: ["workerd", "worker", "browser"],
  target: "es2022",
  minify: true,
  tsconfig: "tsconfig.json",
  // lib/logos.ts guards against client bundles with "server-only": the Worker is server code
  alias: { "server-only": "./cloudflare/empty.ts" },
  define: { "process.env.NEXT_PUBLIC_SITE_URL": JSON.stringify(process.env.NEXT_PUBLIC_SITE_URL ?? "") },
  external: ["node:*"],
  logLevel: "warning",
});

writeFileSync(path.join(out, "_routes.json"), JSON.stringify({ version: 1, include: ["/mcp", "/mcp/", "/r/cloud.json"], exclude: [] }, null, 2));

// Cloudflare Pages: 20,000 files per deployment on the free plan.
let files = 0;
const walk = (dir: string) => readdirSync(dir).forEach((f) => (statSync(path.join(dir, f)).isDirectory() ? walk(path.join(dir, f)) : files++));
walk(out);
console.log(`✓ out/ ready for Cloudflare Pages: ${files} files (limit 20,000), Worker for /mcp and /r/cloud.json`);
if (files > 19_000) throw new Error("Too many files for Cloudflare Pages");
