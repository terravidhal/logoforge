import type { Metadata } from "next";
import Link from "next/link";

import { BackButton } from "@/components/back-button";
import { LogoImage } from "@/components/logo/logo-image";
import { Breadcrumbs, PageShell } from "@/components/page-shell";
import { Section } from "@/components/section";
import { categoryCopy } from "@/lib/category-copy";
import { categories, logos, logosInCategory } from "@/lib/logos";

export const metadata: Metadata = {
  title: "Logo categories",
  description: `Browse ${logos.length} developer logos by category — AI, frameworks, databases, cloud, DevOps, payments and more.`,
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  return (
    <PageShell>
      <div className="px-5 pt-10 pb-12 sm:px-8 sm:pt-14">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <BackButton fallback="/#logos" />
          <Breadcrumbs items={[{ name: "Logos", href: "/#logos" }, { name: "Categories" }]} />
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">Logo categories</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground sm:text-lg">
          {logos.length} logos across {categories.filter((c) => c.count > 0).length} categories.
        </p>
      </div>
      <Section crosses={false}>
        <ul className="grid gap-px bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const preview = logosInCategory(c.slug).slice(0, 5);
            return (
              <li key={c.slug}>
                <Link href={`/categories/${c.slug}`} className="flex h-full flex-col gap-4 bg-background p-6 transition-colors hover:bg-card">
                  <div className="flex h-8 items-center gap-3">
                    {preview.map((l) => (
                      <LogoImage key={l.slug} slug={l.slug} name={l.name} variants={l.variants} className="max-h-7 max-w-7 object-contain" loaderClassName="size-5" />
                    ))}
                  </div>
                  <div>
                    <h2 className="font-medium">
                      {c.name} <span className="font-mono text-xs text-muted-foreground">{c.count || "soon"}</span>
                    </h2>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{categoryCopy[c.slug]}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
    </PageShell>
  );
}
