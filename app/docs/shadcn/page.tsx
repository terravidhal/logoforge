import type { Metadata } from "next";
import Link from "next/link";

import { DocsHeader, Prose } from "@/components/docs/prose";
import { CodeBlock } from "@/components/logo/code-block";
import { registriesSnippet } from "@/lib/registry";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "shadcn registry — install logos with the CLI",
  description:
    "Add the @logoforge registry to components.json once, then install any logo as a typed React component with npx shadcn add @logoforge/<logo>.",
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
        <h2>1. Add the registry (once)</h2>
        <p>
          In your project&apos;s <code>components.json</code>, declare the <code>@logoforge</code> namespace:
        </p>
        <div className="code">
          <CodeBlock label="components.json" code={registriesSnippet()} />
        </div>

        <h2>2. Install logos</h2>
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
          Each logo lands in <code>components/logos/&lt;logo&gt;.tsx</code>. Without the registry entry you can
          install from the full URL instead:
        </p>
        <div className="code">
          <CodeBlock label="Terminal" code={`npx shadcn@latest add ${siteUrl}/r/stripe.json`} />
        </div>

        <h2>3. Use it</h2>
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
