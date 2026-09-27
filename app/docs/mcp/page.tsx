import type { Metadata } from "next";

import { DocsHeader, Prose } from "@/components/docs/prose";
import { CodeBlock } from "@/components/logo/code-block";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "MCP server — logos for Claude, Cursor and Windsurf",
  description:
    "Connect the Logoforge MCP server to your AI editor: search developer logos, read SVGs and React components, and install them from a prompt.",
  alternates: { canonical: "/docs/mcp" },
};

const tools = [
  { name: "search_logos", desc: "Find logos by name, alias or category. Returns slugs, variants and install commands." },
  { name: "list_categories", desc: "All categories with their logo counts." },
  { name: "get_logo", desc: "One logo: variants, brand color, SVG URLs, component name, usage snippet, install command." },
  { name: "get_logo_svg", desc: "Raw SVG of a variant: icon, icon-dark, icon-mono, wordmark, wordmark-dark." },
  { name: "get_logo_component", desc: "The full TypeScript source the shadcn CLI would install." },
];

export default function McpDocs() {
  const url = `${siteUrl}/mcp`;
  return (
    <>
      <DocsHeader
        title="MCP server"
        lead="A read-only Model Context Protocol server over streamable HTTP. No key, no account — point your editor at the URL."
      />
      <Prose>
        <div className="code">
          <CodeBlock label="Server URL" code={url} />
        </div>

        <h2>Claude Code</h2>
        <div className="code">
          <CodeBlock label="Terminal" code={`claude mcp add --transport http logoforge ${url}`} />
        </div>

        <h2>Cursor</h2>
        <p>
          Add it to <code>.cursor/mcp.json</code> (project) or <code>~/.cursor/mcp.json</code> (global):
        </p>
        <div className="code">
          <CodeBlock label="mcp.json" code={JSON.stringify({ mcpServers: { logoforge: { url } } }, null, 2)} />
        </div>

        <h2>Windsurf</h2>
        <p>
          In <code>~/.codeium/windsurf/mcp_config.json</code>:
        </p>
        <div className="code">
          <CodeBlock label="mcp_config.json" code={JSON.stringify({ mcpServers: { logoforge: { serverUrl: url } } }, null, 2)} />
        </div>

        <h2>VS Code</h2>
        <p>
          In <code>.vscode/mcp.json</code>:
        </p>
        <div className="code">
          <CodeBlock label=".vscode/mcp.json" code={JSON.stringify({ servers: { logoforge: { type: "http", url } } }, null, 2)} />
        </div>

        <h2>Tools</h2>
        <ul>
          {tools.map((t) => (
            <li key={t.name}>
              <code>{t.name}</code> — {t.desc}
            </li>
          ))}
        </ul>

        <h2>Try asking</h2>
        <ul>
          <li>&ldquo;Add the Stripe, Vercel and Supabase logos as components in grayscale.&rdquo;</li>
          <li>&ldquo;Which AI provider logos does Logoforge have? Show the slugs.&rdquo;</li>
          <li>&ldquo;Put the PostgreSQL logo next to the database section title, mono, 20px.&rdquo;</li>
        </ul>
      </Prose>
    </>
  );
}
