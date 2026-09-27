import type { Metadata } from "next";
import Link from "next/link";

import { BackButton } from "@/components/back-button";
import { ContactEmail } from "@/components/contact-email";
import { DocsHeader, Prose } from "@/components/docs/prose";
import { Breadcrumbs, PageShell } from "@/components/page-shell";
import { logos } from "@/lib/logos";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Credits, licences, trademarks and removal",
  description:
    "Where Logoforge's logos come from (Simple Icons, gilbarbara/logos, Wikimedia Commons, official brand artwork), how trademarks apply, and how brand owners can request a removal.",
  alternates: { canonical: "/legal" },
};

/** Counts per source, from the generated manifest — the page never drifts from the data. */
function sourceCounts() {
  const counts = new Map<string, number>();
  for (const logo of logos) {
    const origin = logo.sources.icon?.origin.replace(/ \(.*\)$/, "") ?? "Logoforge";
    const key = origin === "simple-icons" ? "Simple Icons" : origin;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

export default function LegalPage() {
  const counts = sourceCounts();
  const n = (key: string) => counts.get(key) ?? 0;

  return (
    <PageShell>
      <div className="px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <BackButton fallback="/" />
          <Breadcrumbs items={[{ name: "Logos", href: "/#logos" }, { name: "Legal" }]} />
        </div>
        <div className="mt-6">
          <DocsHeader
            title="Credits, licences & trademarks"
            lead={`${logos.length} logos, three kinds of source, one rule: every file says where it comes from — on its own logo page and in the public data.`}
          />
        </div>

        <Prose>
          <h2 id="credits">Credits and licences</h2>
          <ul>
            <li>
              <strong>Simple Icons</strong> — {n("Simple Icons")} icons, and most one-color versions.{" "}
              <a href="https://github.com/simple-icons/simple-icons" target="_blank" rel="noreferrer">
                simple-icons/simple-icons
              </a>
              , CC0 1.0. Icons that Simple Icons publishes under another licence (CC BY, GPL, MIT…) are excluded.
            </li>
            <li>
              <strong>gilbarbara/logos</strong> — {n("gilbarbara/logos")} icons and most color and wordmark files.{" "}
              <a href="https://github.com/gilbarbara/logos" target="_blank" rel="noreferrer">
                gilbarbara/logos
              </a>
              , CC0 1.0.
            </li>
            <li>
              <strong>Wikimedia Commons</strong> — {n("Wikimedia Commons")} logos whose files are marked public
              domain there (text-only marks below the threshold of originality).
            </li>
            <li>
              <strong>Official brand artwork</strong> — {n("official website")} logos taken from the brand&apos;s own
              website when no free set has them. They are marked <code>trademark</code> in the data: no licence is
              granted beyond referring to the brand.
            </li>
          </ul>
          <p>
            Every logo page names its source and links to the exact file. Logoforge optimizes the files (SVGO, unique
            ids) and derives dark and one-color variants; those derivatives carry the same status as their source.
            The logo tooling and data are open source under the MIT licence on{" "}
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            .
          </p>

          <h2 id="trademarks">Trademarks</h2>
          <p>
            All product names, logos and brands are property of their respective owners. They appear on Logoforge
            for identification only; their presence does not imply any affiliation with or endorsement by their
            owners. A free source licence covers the <em>file</em>, not the <em>brand</em>: use a logo to refer to
            the product it represents — an integrations page, a &ldquo;built with&rdquo; section, a sign-in button —
            and follow the brand&apos;s own guidelines, linked on its logo page when they are public.
          </p>

          <h2 id="removal">Removal requests</h2>
          <p>
            If you represent a brand shown here and want its logo removed or corrected, write to{" "}
            <ContactEmail subject="Logoforge removal request" /> from an address at your company&apos;s domain, with
            the logo page URL. Requests are handled within 72 hours, no questions asked: the logo leaves the gallery,
            the registry, the API and the public repository.
          </p>

          <h2 id="privacy">Privacy</h2>
          <p>
            Logoforge has no accounts, no ads network and no tracking cookies. Your browser stores your theme choice
            and, for a few minutes, your position in the gallery so the Back button returns you there. Sponsor cards
            are plain links.
          </p>

          <h2 id="contact">Contact</h2>
          <p>
            <ContactEmail subject="Logoforge" /> · or open an issue on{" "}
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            . Looking to sponsor? See <Link href="/sponsors">sponsors</Link>.
          </p>
        </Prose>
      </div>
    </PageShell>
  );
}
