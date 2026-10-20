import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";

import { CLOUD_ITEM_HEADERS, cloudItem } from "@/lib/cloud-item";
import { MCP_SERVER_INFO, registerTools } from "@/lib/mcp-tools";

/**
 * Logoforge on Cloudflare Workers (docs/10-MIGRATION-CLOUDFLARE.md). Everything is static (out/),
 * served free and without a request limit; only requests that match no file reach this Worker:
 *   /mcp           the MCP server (stateless streamable HTTP), its tools reading the static files
 *   /r/cloud.json  the logo cloud registry item, configured by its query string
 * and unknown paths (handed to the static 404 page). Bundled by scripts/build-cf.mts into .cloudflare/worker.js.
 */

type Env = { ASSETS: { fetch: (request: Request | string) => Promise<Response> } };

async function asset(env: Env, origin: string, path: string) {
  const res = await env.ASSETS.fetch(new Request(new URL(path, origin)));
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res;
}

async function mcp(request: Request, env: Env) {
  // Stateless server: no SSE stream to open. Without this, a GET hangs until the runtime cancels it and clients
  // (Claude Code) reconnect in a loop: 140,000 failed requests on 19/10, over the daily Workers limit.
  if (request.method === "GET" || request.method === "HEAD") {
    return new Response(JSON.stringify({ jsonrpc: "2.0", error: { code: -32000, message: "Method not allowed." }, id: null }), {
      status: 405,
      headers: { Allow: "POST", "Content-Type": "application/json" },
    });
  }
  const { origin } = new URL(request.url);
  const server = new McpServer(MCP_SERVER_INFO);
  registerTools(server, {
    svg: async (slug, v) => (await asset(env, origin, `/logos/${slug}/${v}.svg`)).text(),
    // the static registry item of the logo carries its component source
    componentSource: async (slug) => ((await (await asset(env, origin, `/r/${slug}.json`)).json()) as { files: { content: string }[] }).files[0].content,
  });
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  await server.connect(transport);
  return transport.handleRequest(request);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/mcp" || url.pathname === "/mcp/") return mcp(request, env);
    if (url.pathname === "/r/cloud.json") return Response.json(cloudItem(url), { headers: CLOUD_ITEM_HEADERS });
    return env.ASSETS.fetch(request);
  },
};
