import { execFileSync } from "node:child_process";

import { describe, expect, it } from "vitest";

/**
 * The existing data guard (logos-data/scripts/check.ts), run as part of the suite: unsafe SVG
 * (scripts, remote content), missing viewBox, fixed sizes, a licence that isn't CC0 / approved,
 * a declared file missing or a file nobody declares.
 */
describe("logos-data check", () => {
  it("passes on the whole set", () => {
    const out = execFileSync(process.execPath, ["node_modules/tsx/dist/cli.mjs", "logos-data/scripts/check.ts"], { encoding: "utf8" });
    expect(out).toMatch(/✓|ok|passed/i);
  }, 120_000);
});
