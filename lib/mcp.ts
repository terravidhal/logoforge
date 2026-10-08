import { readFile } from "node:fs/promises";
import path from "node:path";

import { createMcpHandler } from "mcp-handler";

import { MCP_SERVER_INFO, registerTools } from "@/lib/mcp-tools";
import { readComponentSource } from "@/lib/registry";

/** Logoforge MCP server on Vercel (app/mcp/route.vercel.ts): the tools read the logos from disk. */
export const mcpHandler = createMcpHandler(
  (server) =>
    registerTools(server, {
      svg: (slug, v) => readFile(path.join(process.cwd(), "logos-data", "logos", slug, `${v}.svg`), "utf-8"),
      componentSource: readComponentSource,
    }),
  { serverInfo: MCP_SERVER_INFO },
  { basePath: "/mcp" },
);
