import { siteConfig, siteUrl } from "@/lib/site";

/**
 * Injects a schema.org JSON-LD block. Search engines read this to build rich
 * results (breadcrumbs, site search, images). Invisible to users; server-only.
 * The JSON is trusted (built from our own data), so dangerouslySetInnerHTML is
 * the standard, safe way to emit a <script type="application/ld+json">.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** The site itself, with its search box (sitelinks search in Google). */
export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
    author: { "@type": "Person", name: "Vidhal Elame", url: siteConfig.links.x },
  };
}

/** Breadcrumb trail: Logos › Category › Logo. */
export function breadcrumbLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${siteUrl}${c.path}`,
    })),
  };
}

/** FAQ accordion in Google results. */
export function faqPageLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
