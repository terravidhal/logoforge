import { Gallery } from "@/components/gallery/gallery";
import { JsonLd, faqPageLd, websiteLd } from "@/components/json-ld";
import { AfricanBrands } from "@/components/landing/african-brands";
import { CloudTeaser } from "@/components/landing/cloud-teaser";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { LogoMarquee } from "@/components/landing/logo-marquee";
import { McpOrbit } from "@/components/landing/mcp-orbit";
import { MoreFromMaker } from "@/components/landing/more-from-maker";
import { ShipWays } from "@/components/landing/ship-ways";
import { Shoutouts } from "@/components/landing/shoutouts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { faqs } from "@/lib/faqs";
import { catalog, categories } from "@/lib/logos";
import { gallerySponsors } from "@/lib/sponsors";

// Re-render daily so an expired sponsor card disappears without a redeploy.
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <JsonLd data={websiteLd()} />
      <JsonLd data={faqPageLd(faqs)} />
      <SiteHeader />
      <main className="flex-1">
        {/* Construction rails: the vertical hairlines every section hangs on */}
        <div className="mx-auto w-full max-w-6xl border-x border-border/60">
          <Hero />
          <LogoMarquee />
          <Gallery items={catalog()} categories={categories} sponsors={gallerySponsors()} />
          <Shoutouts />
          <ShipWays />
          <CloudTeaser />
          <McpOrbit />
          <AfricanBrands />
          <Faq />
          <MoreFromMaker />
          <FinalCta />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
