import type { Metadata } from "next";
import Link from "next/link";

import { DocsHeader, Prose } from "@/components/docs/prose";
import { CodeBlock } from "@/components/logo/code-block";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "JSON API — developer logos, free and open",
  description:
    "Static JSON endpoints for every Logoforge logo: SVG URLs per variant, brand color, categories, component name and shadcn install command. CORS open.",
  alternates: { canonical: "/docs/api" },
};

export default function ApiDocs() {
  return (
    <>
      <DocsHeader
        title="JSON API"
        lead="Static files served from the CDN: fast, cacheable, no key and CORS open. Use them for your own galleries, scripts or build steps."
      />
      <Prose>
        <h2>Endpoints</h2>
        <ul>
          <li>
            <a href={`${siteUrl}/api/logos.json`}>
              <code>GET /api/logos.json</code>
            </a>{" "}
            — every logo, plus the category list.
          </li>
          <li>
            <a href={`${siteUrl}/api/logos/stripe.json`}>
              <code>GET /api/logos/&lt;logo&gt;.json</code>
            </a>{" "}
            — one logo, including the source and licence of each file.
          </li>
          <li>
            <code>GET /logos/&lt;logo&gt;/&lt;variant&gt;.svg</code> — the files themselves.
          </li>
        </ul>

        <h2>Example</h2>
        <div className="code">
          <CodeBlock label="Terminal" code={`curl ${siteUrl}/api/logos/stripe.json`} />
        </div>
        <div className="code">
          <CodeBlock
            label="Response (excerpt)"
            code={JSON.stringify(
              {
                slug: "stripe",
                name: "Stripe",
                categories: ["payments"],
                hex: "#635bff",
                page: `${siteUrl}/logos/stripe`,
                svg: {
                  icon: `${siteUrl}/logos/stripe/icon.svg`,
                  "icon-mono": `${siteUrl}/logos/stripe/icon-mono.svg`,
                  wordmark: `${siteUrl}/logos/stripe/wordmark.svg`,
                },
                component: "StripeLogo",
                install: "npx shadcn@latest add @logoforge/stripe",
              },
              null,
              2,
            )}
          />
        </div>

        <h2>Variants</h2>
        <p>
          <code>icon</code> is always present. <code>icon-mono</code> (currentColor), <code>icon-dark</code>,{" "}
          <code>wordmark</code> and <code>wordmark-dark</code> exist when the brand supports them — read the{" "}
          <code>svg</code> object rather than guessing file names.
        </p>

        <h2>Fair use</h2>
        <p>
          Cache the index on your side instead of fetching it on every page view. Logos are trademarks of their
          owners — see <Link href="/legal">credits &amp; licences</Link>.
        </p>
      </Prose>
    </>
  );
}
