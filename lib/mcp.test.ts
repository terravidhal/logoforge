import { describe, expect, it } from "vitest";

import { POST } from "@/app/mcp/route.vercel";

/**
 * The MCP server, driven like an AI client would: JSON-RPC over streamable HTTP on /mcp.
 * Responses may come back as JSON or as a one-event SSE stream; both are read.
 */
let id = 0;
async function rpc(method: string, params: Record<string, unknown> = {}) {
  const res = await POST(
    new Request("https://logoforge.terravidhal.me/mcp", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params }),
    }),
  );
  expect(res.status).toBe(200);
  const text = await res.text();
  const json = text.trimStart().startsWith("{") ? text : text.split("\n").find((l) => l.startsWith("data:"))!.slice(5);
  const msg = JSON.parse(json);
  expect(msg.error).toBeUndefined();
  return msg.result;
}

const call = async (name: string, args: Record<string, unknown>) => {
  const result = await rpc("tools/call", { name, arguments: args });
  return result.content[0].text as string;
};

describe("MCP server", () => {
  it("introduces itself", async () => {
    const result = await rpc("initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "vitest", version: "1" } });
    expect(result.serverInfo.name).toBe("logoforge");
  });

  it("offers its six tools, every one declared read-only and safe", async () => {
    const { tools } = await rpc("tools/list");
    expect(tools.map((t: { name: string }) => t.name).sort()).toEqual(
      ["build_logo_cloud", "get_logo", "get_logo_component", "get_logo_svg", "list_categories", "search_logos"].sort(),
    );
    for (const t of tools) {
      expect(t.annotations, t.name).toMatchObject({ readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false });
    }
  });

  it("search_logos finds Stripe first, and says so when nothing matches", async () => {
    const hits = JSON.parse(await call("search_logos", { query: "stripe", limit: 3 }));
    expect(hits[0]).toMatchObject({ slug: "stripe", install: "npx shadcn@latest add @logoforge/stripe" });
    expect(await call("search_logos", { query: "zzzz-no-such-brand" })).toMatch(/No logo matches/);
  });

  it("get_logo and get_logo_svg return the details and the raw SVG", async () => {
    const logo = JSON.parse(await call("get_logo", { slug: "stripe" }));
    expect(logo.component).toBe("StripeLogo");
    expect(logo.svg.icon).toBe("https://logoforge.terravidhal.me/logos/stripe/icon.svg");

    const svg = await call("get_logo_svg", { slug: "stripe" });
    expect(svg.startsWith("<svg")).toBe(true);
    expect(svg).toContain("viewBox");
    expect(svg).not.toMatch(/<script|on\w+=/i);
  });

  it("explains unknown logos and missing variants instead of failing", async () => {
    expect(await call("get_logo", { slug: "nope" })).toMatch(/Unknown logo/);
    const noWordmark = JSON.parse(await call("search_logos", { query: "a", limit: 50 })).find(
      (l: { variants: string[] }) => !l.variants.includes("wordmark"),
    );
    expect(await call("get_logo_svg", { slug: noWordmark.slug, variant: "wordmark" })).toMatch(/Available:/);
  });

  it("list_categories and get_logo_component work", async () => {
    const cats = JSON.parse(await call("list_categories", {}));
    expect(cats.length).toBeGreaterThan(5);
    expect(cats.every((c: { count: number }) => c.count > 0)).toBe(true);
    expect(await call("get_logo_component", { slug: "stripe" })).toContain("StripeLogo");
  });

  it("build_logo_cloud returns the code, the install command and the builder link", async () => {
    const out = JSON.parse(await call("build_logo_cloud", { logos: ["stripe", "vercel", "linear"], layout: "marquee" }));
    expect(out.file).toBe("components/logo-cloud.tsx");
    expect(out.code).toContain("StripeLogo");
    expect(out.builder).toContain("/cloud?logos=stripe,vercel,linear&layout=marquee");
    expect(await call("build_logo_cloud", { logos: ["stripe", "vercel", "nope"] })).toMatch(/Unknown logos: nope/);
  });
});
