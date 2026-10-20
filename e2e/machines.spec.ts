import { expect, test } from "@playwright/test";

/** What programs use: the shadcn registry, the JSON API, the MCP server, SEO files. Desktop only. */
test.skip(({ isMobile }) => isMobile, "no browser involved");

test("the shadcn registry index and an item are served as JSON", async ({ request }) => {
  const index = await request.get("/r/registry.json");
  expect(index.ok()).toBe(true);
  const body = await index.json();
  expect(body.name).toBe("logoforge");
  expect(body.items.length).toBeGreaterThanOrEqual(971);

  const item = await request.get("/r/stripe.json");
  expect(item.headers()["access-control-allow-origin"]).toBe("*");
  expect((await item.json()).files[0].content).toContain("StripeLogo");
  expect((await request.get("/r/not-a-logo.json")).status()).toBe(404);
});

test("the logo cloud registry item takes its config from the link", async ({ request }) => {
  const res = await request.get("/r/cloud.json?logos=stripe,vercel,linear&layout=marquee");
  expect(res.ok()).toBe(true);
  const item = await res.json();
  expect(item.files[0].content).toContain("StripeLogo");
  expect(item.registryDependencies.join(" ")).toContain("stripe");
});

test("the JSON API lists every logo and serves one with its sources", async ({ request }) => {
  const all = await (await request.get("/api/logos.json")).json();
  expect(all.count).toBeGreaterThanOrEqual(971);
  const one = await request.get("/api/logos/stripe.json");
  expect(one.headers()["access-control-allow-origin"]).toBe("*");
  expect((await one.json()).sources.icon.license).toBeTruthy();
});

test("the MCP endpoint answers a real client", async ({ request }) => {
  const res = await request.post("/mcp", {
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    data: { jsonrpc: "2.0", id: 1, method: "tools/list", params: {} },
  });
  expect(res.ok()).toBe(true);
  expect(await res.text()).toContain("search_logos");
});

test("a GET on the MCP endpoint is refused at once (no hanging stream)", async ({ request }) => {
  const res = await request.get("/mcp", { headers: { accept: "text/event-stream" }, timeout: 10_000 });
  expect(res.status()).toBe(405);
  expect(res.headers()["allow"]).toBe("POST");
});

test("logo files are cached a week; robots and sitemap are in place", async ({ request }) => {
  const svg = await request.get("/logos/stripe/icon.svg");
  expect(svg.ok()).toBe(true);
  expect(svg.headers()["cache-control"]).toContain("max-age=604800");
  expect(svg.headers()["content-type"]).toContain("image/svg+xml");

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /mcp");
  expect(robots).toContain("sitemap.xml");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect((sitemap.match(/<loc>/g) ?? []).length).toBeGreaterThan(971);
});
