import path from "node:path";

import { defineConfig } from "vitest/config";

/**
 * Unit tests (Vitest): the logo catalog, the shadcn registry, the public API, the MCP server,
 * search, the logo-cloud generator, sponsors. Browser journeys live in e2e/ (Playwright).
 * Run: npm test
 */
export default defineConfig({
  test: {
    include: ["lib/**/*.test.ts", "app/**/*.test.ts", "tests/**/*.test.ts"],
    exclude: ["node_modules/**", "logos-data/**", ".next/**", "e2e/**"],
    environment: "node",
    testTimeout: 30_000,
    env: {
      NEXT_PUBLIC_SITE_URL: "https://logoforge.terravidhal.me",
      NEXT_PUBLIC_LOGOS_CDN: "",
    },
  },
  resolve: {
    alias: {
      "server-only": path.resolve(import.meta.dirname, "tests/server-only.ts"),
      "@": path.resolve(import.meta.dirname, "."),
    },
  },
});
