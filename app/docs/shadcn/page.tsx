import type { Metadata } from "next";
import Link from "next/link";

import { DocsHeader, Prose } from "@/components/docs/prose";
import { CodeBlock } from "@/components/logo/code-block";
import { registriesSnippet } from "@/lib/registry";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "shadcn registry — install logos with the CLI",
  description:
    "@logoforge is in the official shadcn registry directory: install any logo as a typed React component with npx shadcn add @logoforge/<logo> — no setup.",
  alternates: { canonical: "/docs/shadcn" },
};

export default function ShadcnDocs() {
  return (
    <>
      <DocsHeader
        title="shadcn registry"
        lead="Every logo is a shadcn registry item. The CLI writes one self-contained component per logo into your project — no package, no runtime dependency."
      />
      <Prose>
        <h2>1. Install logos</h2>
        <p>
          <code>@logoforge</code> is listed in the{" "}
          <a href="https://ui.shadcn.com/docs/directory" target="_blank" rel="noreferrer">
            official shadcn registry directory
          </a>
          , so the CLI knows it out of the box — nothing to configure in a project already set up with shadcn.
        </p>
        <div className="code">
          <CodeBlock
            label="Terminal"
            code={[
              "npx shadcn@latest add @logoforge/stripe",
              "",
              "# several at once",
              "npx shadcn@latest add @logoforge/vercel @logoforge/supabase @logoforge/github",
            ].join("\n")}
          />
        </div>
        <p>
          Each logo lands in <code>components/logos/&lt;logo&gt;.tsx</code>. You can also install from the full URL,
          which works with any shadcn version:
        </p>
        <div className="code">
          <CodeBlock label="Terminal" code={`npx shadcn@latest add ${siteUrl}/r/stripe.json`} />
        </div>
        <p>
          On an older CLI that doesn&apos;t know the directory yet, declare the namespace once in{" "}
          <code>components.json</code>:
        </p>
        <div className="code">
          <CodeBlock label="components.json" code={registriesSnippet()} />
        </div>

        <h2>2. Use it</h2>
        <div className="code">
          <CodeBlock
            label="app/page.tsx"
            code={[
              'import { StripeLogo } from "@/components/logos/stripe";',
              "",
              "export default function Page() {",
              '  return <StripeLogo className="size-10" />;',
              "}",
            ].join("\n")}
          />
        </div>
        <p>
          Props and dark mode are covered in <Link href="/docs/react">React component</Link>. The component name is
          the logo&apos;s slug in PascalCase plus <code>Logo</code> — it&apos;s shown on every logo page.
        </p>

        <h2>Updating a logo</h2>
        <p>
          Brands redraw their marks. Re-run the command with <code>--overwrite</code> to pull the current version:
        </p>
        <div className="code">
          <CodeBlock label="Terminal" code="npx shadcn@latest add @logoforge/stripe --overwrite" />
        </div>

        <h2>Registry endpoints</h2>
        <ul>
          <li>
            Index: <a href={`${siteUrl}/r/registry.json`}>/r/registry.json</a>
          </li>
          <li>
            One item: <code>/r/&lt;logo&gt;.json</code> — e.g. <a href={`${siteUrl}/r/stripe.json`}>/r/stripe.json</a>
          </li>
        </ul>
        <p>Both are static files: no token, no rate limit, CORS open.</p>
      </Prose>
    </>
  );
}
