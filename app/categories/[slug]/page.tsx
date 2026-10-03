import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BackButton } from "@/components/back-button";
import { JsonLd, breadcrumbLd } from "@/components/json-ld";
import { SearchableLogoGrid } from "@/components/logo/searchable-logo-grid";
import { Breadcrumbs, PageShell } from "@/components/page-shell";
import { Section } from "@/components/section";
import { categoryCopy } from "@/lib/category-copy";
import { categories, getCategory, logosInCategory } from "@/lib/logos";
import { siteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.count > 0 ? `${category.name} logos — ${category.count} SVG logos` : `${category.name} logos`,
    description: categoryCopy[slug],
    alternates: { canonical: `/categories/${slug}` },
    // An empty category is a placeholder page: keep it out of the index.
    ...(category.count === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const items = logosInCategory(slug);
  const crumbs = [
    { name: "Logos", path: "/" },
    { name: category.name, path: `/categories/${slug}` },
  ];

  return (
    <PageShell>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${category.name} logos`,
          description: categoryCopy[slug],
          url: `${siteUrl}/categories/${slug}`,
          hasPart: items.slice(0, 50).map((l) => ({
            "@type": "ImageObject",
            name: `${l.name} logo`,
            contentUrl: `${siteUrl}/logos/${l.slug}/icon.svg`,
            url: `${siteUrl}/logos/${l.slug}`,
          })),
        }}
      />

      <div aria-hidden className="absolute inset-x-0 top-0 h-80 overflow-hidden">
        <div className="absolute inset-0 bg-grid-lg mask-[linear-gradient(to_bottom,black,transparent)]" />
      </div>
      <div className="relative px-5 pt-10 pb-12 sm:px-8 sm:pt-14">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <BackButton fallback="/categories" />
          <Breadcrumbs items={[{ name: "Logos", href: "/#logos" }, { name: "Categories", href: "/categories" }, { name: category.name }]} />
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          {category.name} logos
        </h1>
        <p className="mt-3 max-w-2xl text-pretty text-muted-foreground sm:text-lg">{categoryCopy[slug]}</p>
        <p className="mt-4 font-mono text-xs text-muted-foreground">
          {category.count > 0 ? `${category.count} logos · SVG · React · shadcn` : "Landing in the first release"}
        </p>
      </div>

      <Section crosses={false}>
        {items.length > 0 ? (
          <SearchableLogoGrid
            label={category.name}
            items={items.map((l) => ({ slug: l.slug, name: l.name, variants: l.variants, aliases: l.aliases }))}
          />
        ) : (
          <p className="px-5 py-16 text-center text-muted-foreground sm:px-8">
            Official artwork is being sourced from each brand&apos;s press kit.{" "}
            <Link href="/" className="font-medium text-foreground underline-offset-4 hover:underline">
              Browse all logos
            </Link>
          </p>
        )}
      </Section>

      <Section className="px-5 py-12 sm:px-8">
        <h2 className="text-sm font-medium">More categories</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {categories
            .filter((c) => c.slug !== slug && c.count > 0)
            .map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/categories/${c.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                >
                  {c.name}
                  <span className="tabular-nums opacity-60">{c.count}</span>
                </Link>
              </li>
            ))}
        </ul>
      </Section>
    </PageShell>
  );
}
