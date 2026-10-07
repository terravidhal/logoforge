import { expect, test, type Page } from "@playwright/test";

/** What a visitor does: browse the gallery, search, filter, open a logo, copy or download it. */

/** Every logo image currently on screen has really loaded (no broken image). */
async function expectLogosLoaded(page: Page, min: number) {
  await expect
    .poll(() =>
      page.evaluate(() =>
        [...document.querySelectorAll<HTMLImageElement>("img")].filter(
          (i) => i.src.includes("/logos/") && i.getClientRects().length > 0 && i.complete && i.naturalWidth > 0,
        ).length,
      ),
    )
    .toBeGreaterThanOrEqual(min);
  const broken = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLImageElement>("img")]
      .filter((i) => i.src.includes("/logos/") && i.complete && i.naturalWidth === 0 && i.getClientRects().length > 0)
      .map((i) => i.src),
  );
  expect(broken).toEqual([]);
}

test("the home page shows the gallery with real logos", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Logoforge/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.locator("#logos").scrollIntoViewIfNeeded();
  await expectLogosLoaded(page, 8);
  await expect(page.getByRole("heading", { name: "Shared by builders" })).toBeAttached();
});

test("searching the gallery narrows it to the brand, and clearing brings everything back", async ({ page }) => {
  await page.goto("/#logos");
  await page.waitForLoadState("networkidle"); // typing before hydration would be lost
  // the gallery's own box (the hero has another "Search logos" that submits to this one)
  const gallery = page.locator("#logos");
  const search = gallery.getByLabel("Search logos");
  await search.fill("stripe");
  await expect(page).toHaveURL(/q=stripe/);
  await expect(gallery.getByRole("link", { name: "Stripe logo" }).first()).toBeVisible();
  await expect(gallery.getByRole("link", { name: "Vercel logo" })).toHaveCount(0);
  await gallery.getByRole("button", { name: "Clear search" }).click();
  await expect(gallery.getByRole("link", { name: "Vercel logo" }).first()).toBeVisible();
});

test("a category filter keeps only that category", async ({ page }) => {
  await page.goto("/categories/ai");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/AI/i);
  await expectLogosLoaded(page, 4);
});

test("a logo page offers the install command, copy and download", async ({ page, context, browserName }, info) => {
  await page.goto("/logos/stripe");
  await expect(page.getByRole("heading", { level: 1, name: "Stripe logo" })).toBeVisible();
  await expect(page.getByText("npx shadcn@latest add @logoforge/stripe").first()).toBeVisible();
  await expectLogosLoaded(page, 1);

  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: /Download stripe-icon\.svg/ }).first().click();
  expect((await download).suggestedFilename()).toBe("stripe-icon.svg");

  if (info.project.name === "desktop" && browserName === "chromium") {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.getByRole("button", { name: /Copy icon\.svg/ }).first().click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toMatch(/^<svg/);
  }
});

test("the logo cloud builder updates its link and its code", async ({ page }) => {
  await page.goto("/cloud");
  await page.waitForLoadState("networkidle");
  await expectLogosLoaded(page, 3);
  await page.getByRole("radio", { name: "Marquee" }).first().click();
  await expect(page).toHaveURL(/layout=marquee/);
  await page.getByRole("button", { name: "Remove Vercel" }).click();
  await expect(page).not.toHaveURL(/logos=vercel/);
  await page.getByRole("button", { name: "Code", exact: true }).click();
  // the code is syntax-highlighted (one span per token): match the block's whole text
  const code = page.locator("pre").filter({ hasText: 'from "@/components/logos/stripe"' });
  await expect(code.first()).toBeVisible();
  await expect(code.first()).not.toContainText("@/components/logos/vercel");
});

test("every docs page, the sponsors page and the legal page answer", async ({ page }) => {
  for (const [path, heading] of [
    ["/docs", /Getting started/],
    ["/docs/shadcn", /shadcn/i],
    ["/docs/react", /React/i],
    ["/docs/mcp", /MCP/i],
    ["/docs/api", /API/i],
    ["/sponsors", /developers/i],
    ["/legal", /Legal|Trademark/i],
    ["/categories", /Categor/i],
  ] as const) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }), path).toContainText(heading);
  }
});

test("an unknown page shows the 404 with a way back", async ({ page }) => {
  const res = await page.goto("/logos/this-brand-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("link", { name: /logos|home|back/i }).first()).toBeVisible();
});

test("on a phone, the menu opens and leads to the docs", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone menu");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Docs" }).last().click();
  await expect(page).toHaveURL(/\/docs$/);
});
