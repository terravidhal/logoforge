import { mcpHandler } from "@/lib/mcp";

/**
 * Clean /mcp endpoint: mcp-handler routes by URL path, so we forward the
 * request with the transport path it expects (/mcp/mcp, streamable HTTP).
 */
function forward(request: Request) {
  const url = new URL(request.url);
  url.pathname = "/mcp/mcp";
  return mcpHandler(new Request(url, request));
}

export { forward as GET, forward as POST, forward as DELETE };
