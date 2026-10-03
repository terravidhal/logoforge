import type { Metadata } from "next";

import { BackButton } from "@/components/back-button";
import { CategoryBrowser, type CategoryCard } from "@/components/categories/category-browser";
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
  const cards: CategoryCard[] = categories.map((c) => {
    const inCategory = logosInCategory(c.slug);
    return {
      slug: c.slug,
      name: c.name,
      count: c.count,
      copy: categoryCopy[c.slug] ?? "",
      preview: inCategory.slice(0, 5).map((l) => ({ slug: l.slug, name: l.name, variants: l.variants })),
      logoNames: inCategory.map((l) => l.name),
    };
  });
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
        <CategoryBrowser cards={cards} />
      </Section>
    </PageShell>
  );
}
