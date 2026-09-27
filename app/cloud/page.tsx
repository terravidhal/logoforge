import type { Metadata } from "next";

import { BackButton } from "@/components/back-button";
import { CloudBuilder } from "@/components/cloud/cloud-builder";
import { JsonLd } from "@/components/json-ld";
import { PageShell } from "@/components/page-shell";
import { catalog, logos } from "@/lib/logos";
import { siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Logo cloud builder — “Trusted by” sections in seconds",
  description: `Pick 3 to 12 of ${logos.length} developer logos, choose a grid, marquee or bento layout, and copy a ready React section or install it with one shadcn command.`,
  alternates: { canonical: "/cloud" },
};

export default function CloudPage() {
  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Logoforge logo cloud builder",
          url: `${siteUrl}/cloud`,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-80 overflow-hidden">
        <div className="absolute inset-0 bg-grid-lg mask-[linear-gradient(to_bottom,black,transparent)]" />
      </div>
      <div className="relative px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
        <BackButton fallback="/" />
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Logo cloud builder</h1>
        <p className="mt-3 max-w-2xl text-pretty text-muted-foreground sm:text-lg">
          Pick your logos, choose a layout, and ship a &ldquo;Trusted by&rdquo; section — as code, or with one shadcn
          command that installs the section and every logo it needs.
        </p>
        <div className="mt-10">
          <CloudBuilder items={catalog()} siteUrl={siteUrl} blockforgeUrl={siteConfig.links.blockforge} />
        </div>
      </div>
    </PageShell>
  );
}
