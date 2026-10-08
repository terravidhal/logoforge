import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests: a production build served on port 3210, driven in Chrome on desktop and on a
 * phone. Logos stay on the site's own files (LOGOS_CDN=off) so the suite never depends on jsDelivr.
 * Run: npm run e2e   (the first run builds the site, ~3 min)
 * Against another server (the Cloudflare build, a preview): E2E_BASE_URL=https://… npm run e2e
 */
const PORT = 3210;
const external = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  timeout: 45_000,
  expect: { timeout: 15_000 },
  use: { baseURL: external ?? `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
  webServer: external
    ? undefined
    : {
        command: `npm run build && npx next start -p ${PORT}`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: !process.env.CI,
        timeout: 600_000,
        env: { E2E_DIST_DIR: ".next-e2e", LOGOS_CDN: "off", NEXT_PUBLIC_SITE_URL: "https://logoforge.terravidhal.me" },
      },
});
