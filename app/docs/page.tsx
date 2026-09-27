import type { Metadata } from "next";
import Link from "next/link";

import { DocsHeader, Prose } from "@/components/docs/prose";
import { CodeBlock } from "@/components/logo/code-block";
import { logos } from "@/lib/logos";

export const metadata: Metadata = {
  title: "Docs — getting started",
  description:
    "Use Logoforge logos as SVG files, typed React components installed with the shadcn CLI, a JSON API or an MCP server for AI editors.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  return (
    <>
      <DocsHeader
        title="Getting started"
        lead={`${logos.length} developer logos, four ways to use them. Pick whichever fits the moment — they all come from the same optimized SVG files.`}
      />
      <Prose>
        <h2>1. Copy or download the SVG</h2>
        <p>
          Every tile in the <Link href="/">gallery</Link> copies the SVG on hover, and every logo page lists each
          variant for download: <code>icon</code>, <code>icon-mono</code>, <code>icon-dark</code>,{" "}
          <code>wordmark</code> and <code>wordmark-dark</code> when the brand has them. Files are optimized with SVGO,
          keep their <code>viewBox</code>, drop fixed sizes and carry ids unique to the logo.
        </p>

        <h2>2. Install a React component with shadcn</h2>
        <p>
          One command writes a typed, dependency-free component into <code>components/logos</code>. You own the file.
        </p>
        <div className="code">
          <CodeBlock label="Terminal" code="npx shadcn@latest add @logoforge/stripe" />
        </div>
        <p>
          Registry setup, multiple logos at once and updates: <Link href="/docs/shadcn">shadcn registry</Link>. Props,
          dark mode and accessibility: <Link href="/docs/react">React component</Link>.
        </p>

        <h2>3. Let your AI editor do it</h2>
        <p>
          The <Link href="/docs/mcp">MCP server</Link> lets Claude, Cursor or Windsurf search the set, read a
          component&apos;s source and install it — ask for &ldquo;the Supabase logo, mono&rdquo; in plain words.
        </p>

        <h2>4. Query the JSON API</h2>
        <p>
          Build your own tooling on the static <Link href="/docs/api">JSON API</Link>: every logo with its SVG URLs,
          brand color, categories, component name and install command. No key, CORS open.
        </p>

        <h2>Licences and trademarks</h2>
        <p>
          The artwork comes from CC0 sources (Simple Icons, gilbarbara/logos) and the tooling is MIT. The logos
          themselves remain trademarks of their owners: use them to refer to the product, follow each brand&apos;s
          guidelines (linked on its page), and don&apos;t imply endorsement. See <Link href="/legal">credits &amp;
          licences</Link>.
        </p>
      </Prose>
    </>
  );
}
