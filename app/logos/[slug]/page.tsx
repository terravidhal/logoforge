import { readFile } from "node:fs/promises";
import path from "node:path";

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import { BackButton } from "@/components/back-button";
import { ContactEmail } from "@/components/contact-email";
import { JsonLd, breadcrumbLd } from "@/components/json-ld";
import { CodeBlock } from "@/components/logo/code-block";
import { LogoImage } from "@/components/logo/logo-image";
import { LogoPreview } from "@/components/logo/logo-preview";
import { DownloadSvgButton } from "@/components/logo/svg-actions";
import { Breadcrumbs, PageShell } from "@/components/page-shell";
import { SponsorCard } from "@/components/sponsors/sponsor-card";
import { Section } from "@/components/section";
import { CopyButton } from "@/components/copy-button";
import { componentName, installCommand } from "@/lib/component-name";
import { getCategory, getLogo, logos, relatedLogos, sourceLabel, type Variant } from "@/lib/logos";
import { siteUrl } from "@/lib/site";
import { activeSponsors } from "@/lib/sponsors";

// Re-render daily so an expired sponsor card disappears without a redeploy.
export const revalidate = 86400;

export const dynamicParams = false;

export function generateStaticParams() {
  return logos.map((logo) => ({ slug: logo.slug }));
}

type Props = { params: Promise<{ slug: string }> };

/** One sponsor per logo page, spread evenly across pages (stable per slug). */
function sponsorFor(slug: string) {
  const list = activeSponsors();
  if (list.length === 0) return undefined;
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return list[h % list.length];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const logo = getLogo(slug);
  if (!logo) return {};
  const variants = logo.variants.includes("wordmark") ? "icon, wordmark" : "icon";
  return {
    title: `${logo.name} logo — SVG, React & shadcn`,
    description: `Download the ${logo.name} logo as SVG (${variants}, color, mono and dark variants) or add it as a typed React component with the shadcn CLI. Free.`,
    alternates: { canonical: `/logos/${logo.slug}` },
  };
}

const LABEL: Record<Variant, string> = {
  icon: "Icon",
  "icon-dark": "Icon (dark mode)",
  "icon-mono": "Mono",
  wordmark: "Wordmark",
  "wordmark-dark": "Wordmark (dark mode)",
};

export default async function LogoPage({ params }: Props) {
  const { slug } = await params;
  const logo = getLogo(slug);
  if (!logo) notFound();

  const svg = (
    await readFile(path.join(process.cwd(), "logos-data", "logos", slug, "icon.svg"), "utf-8")
  ).trim();
  const primary = getCategory(logo.categories[0]);
  const component = componentName(slug);
  const related = relatedLogos(logo);
  const hasMono = logo.variants.includes("icon-mono");
  const hasWordmark = logo.variants.includes("wordmark");

  const usage = [
    `import { ${component} } from "@/components/logos/${slug}";`,
    "",
    `<${component} className="size-8" />`,
    ...(hasMono ? [`<${component} variant="mono" />          {/* currentColor */}`] : []),
    ...(hasWordmark ? [`<${component} type="wordmark" className="h-6 w-auto" />`] : []),
  ].join("\n");

  const crumbs = [
    { name: "Logos", path: "/" },
    ...(primary ? [{ name: primary.name, path: `/categories/${primary.slug}` }] : []),
    { name: logo.name, path: `/logos/${slug}` },
  ];

  const iconSource = logo.sources.icon;

  return (
    <PageShell>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ImageObject",
          name: `${logo.name} logo`,
          description: `${logo.name} logo in SVG format.`,
          contentUrl: `${siteUrl}/logos/${slug}/icon.svg`,
          encodingFormat: "image/svg+xml",
          license: "https://creativecommons.org/publicdomain/zero/1.0/",
          acquireLicensePage: `${siteUrl}/legal`,
          creditText: iconSource ? sourceLabel(iconSource) : "Logoforge",
          copyrightNotice: `${logo.name} is a trademark of its respective owner.`,
        }}
      />

      <div aria-hidden className="absolute inset-x-0 top-0 h-96 overflow-hidden">
        <div className="absolute inset-0 bg-grid-lg mask-[linear-gradient(to_bottom,black,transparent)]" />
      </div>

      <div className="relative px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <BackButton fallback="/#logos" />
          <Breadcrumbs items={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))} />
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{logo.name} logo</h1>
        <p className="mt-3 max-w-2xl text-pretty text-muted-foreground sm:text-lg">
          The {logo.name} logo as clean SVG
          {hasMono ? ", in brand color and mono" : ""}
          {logo.variants.includes("icon-dark") ? ", with a dark-mode variant" : ""}. Copy it, download it, or
          install it as a typed React component.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[3fr_2fr]">
          <LogoPreview slug={slug} name={logo.name} variants={logo.variants} />

          <div className="flex flex-col gap-4">
          <dl className="divide-y divide-border/60 rounded-xl border border-border/60 bg-card text-sm">
            {logo.hex && (
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <dt className="text-muted-foreground">Brand color</dt>
                <dd className="flex items-center gap-2 font-mono">
                  <span className="size-4 rounded border border-border/60" style={{ background: logo.hex }} />
                  {logo.hex}
                  <CopyButton value={logo.hex} label="Copy brand color" toastMessage="Color copied" className="size-7" />
                </dd>
              </div>
            )}
            <div className="flex items-start justify-between gap-3 px-4 py-3">
              <dt className="text-muted-foreground">Categories</dt>
              <dd className="flex flex-wrap justify-end gap-1.5">
                {logo.categories.map((c) => (
                  <Link
                    key={c}
                    href={`/categories/${c}`}
                    className="rounded-full border border-border/60 px-2.5 py-0.5 text-xs hover:border-foreground/30"
                  >
                    {getCategory(c)?.name ?? c}
                  </Link>
                ))}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <dt className="text-muted-foreground">Variants</dt>
              <dd>{logo.variants.length} SVG files</dd>
            </div>
            {logo.url && (
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <dt className="text-muted-foreground">Website</dt>
                <dd>
                  <a href={logo.url} target="_blank" rel="noreferrer nofollow" className="inline-flex items-center gap-1 hover:underline">
                    {new URL(logo.url).hostname.replace(/^www\./, "")}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </dd>
              </div>
            )}
            {logo.guidelines && (
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <dt className="text-muted-foreground">Brand guidelines</dt>
                <dd>
                  <a href={logo.guidelines} target="_blank" rel="noreferrer nofollow" className="inline-flex items-center gap-1 hover:underline">
                    Read before use
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </dd>
              </div>
            )}
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <dt className="text-muted-foreground">Source</dt>
              <dd className="text-right">
                {iconSource ? (
                  <a href={iconSource.url} target="_blank" rel="noreferrer nofollow" className="hover:underline">
                    {sourceLabel(iconSource).replace(/ \(.*\)$/, "")}
                  </a>
                ) : (
                  "Logoforge"
                )}{" "}
                <span className="text-muted-foreground">· {iconSource?.license === "CC0-1.0" ? "CC0" : iconSource?.license}</span>
              </dd>
            </div>
          </dl>
          <SponsorCard sponsor={sponsorFor(slug)} className="h-28 rounded-xl" />
          </div>
        </div>
      </div>

      <Section className="px-5 py-14 sm:px-8">
        <h2 className="text-2xl font-semibold tracking-tight">Use the {logo.name} logo</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="min-w-0 space-y-4">
            <div>
              <CodeBlock label="shadcn CLI" code={installCommand(slug)} />
              <p className="mt-2 text-xs text-muted-foreground">
                Works out of the box — @logoforge is in the{" "}
                <Link href="/docs/shadcn" className="font-medium text-foreground underline-offset-4 hover:underline">
                  official shadcn directory
                </Link>
                . Prefer your AI editor? Use the{" "}
                <Link href="/docs/mcp" className="font-medium text-foreground underline-offset-4 hover:underline">
                  MCP server
                </Link>
                .
              </p>
            </div>
            <CodeBlock label="React" code={usage} />
          </div>
          <CodeBlock label="icon.svg" code={svg} wrap />
        </div>

        <h3 className="mt-10 text-sm font-medium">Download</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {logo.variants.map((v) => (
            <li key={v}>
              <DownloadSvgButton
                src={`/logos/${slug}/${v}.svg`}
                filename={`${slug}-${v}.svg`}
                className="h-9 w-auto gap-2 border border-border/60 px-3 text-sm text-foreground"
              >
                {LABEL[v]}
              </DownloadSvgButton>
            </li>
          ))}
        </ul>
      </Section>

      {related.length > 0 && (
        <Section className="px-5 py-14 sm:px-8">
          <h2 className="text-2xl font-semibold tracking-tight">Related logos</h2>
          <ul className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 sm:grid-cols-4 lg:grid-cols-6">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/logos/${r.slug}`}
                  className="flex aspect-[4/3] flex-col items-center justify-center gap-2.5 bg-background p-3 text-xs text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
                >
                  <span className="flex size-10 items-center justify-center">
                    <LogoImage slug={r.slug} name={r.name} variants={r.variants} className="max-h-10 max-w-10 object-contain" loaderClassName="size-6" />
                  </span>
                  <span className="line-clamp-1">{r.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section className="px-5 py-10 sm:px-8">
        <p className="max-w-3xl text-xs text-pretty text-muted-foreground">
          {logo.name} and the {logo.name} logo are trademarks of their respective owner. Logoforge is not affiliated
          with or endorsed by {logo.name}; the logo is provided to refer to the product. Follow the brand&apos;s own
          guidelines. Own this brand and want it removed?{" "}
          <ContactEmail subject={`Removal request: ${logo.name}`}>Contact us</ContactEmail> — handled within 72 hours.
        </p>
      </Section>
    </PageShell>
  );
}
