import type { Metadata } from "next";

import { BackButton } from "@/components/back-button";
import { Breadcrumbs, PageShell } from "@/components/page-shell";
import { Section } from "@/components/section";
import { GalaxyCard, type GalaxyTone } from "@/components/sponsors/galaxy-card";
import { SponsorBadge } from "@/components/sponsors/sponsor-card";
import { logos } from "@/lib/logos";
import { SPONSOR_DAYS, SPONSOR_PRICE } from "@/lib/sponsors";

export const metadata: Metadata = {
  title: "Sponsor Logoforge — put your product in front of developers",
  description: `A pinned card at the top of the logo gallery and on all ${logos.length} logo pages, for ${SPONSOR_PRICE} per ${SPONSOR_DAYS} days. Developer tools only.`,
  alternates: { canonical: "/sponsors" },
};

/** "neon" = blue/violet neon, "mono" = the site's black and white. */
const CARD_TONE: GalaxyTone = "neon";

const included = [
  "A pinned card at the top of the gallery, above every logo",
  `The sponsor card on all ${logos.length} logo pages`,
  "Your logo, a one-line tagline and a direct link (rel=\"sponsored\")",
  `${SPONSOR_DAYS} full days, starting the day your card goes live`,
];

const rules = [
  "Products for developers and builders: tools, APIs, infrastructure, courses, communities.",
  "No gambling, crypto speculation, adult content or anything misleading.",
  "Two gallery slots at a time, first come, first served.",
  "We keep the right to decline a sponsor that doesn't fit the audience.",
];

export default function SponsorsPage() {
  return (
    <PageShell>
      <div aria-hidden className="absolute inset-x-0 top-0 h-80 overflow-hidden">
        <div className="absolute inset-0 bg-grid-lg mask-[linear-gradient(to_bottom,black,transparent)]" />
      </div>
      <div className="relative px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <BackButton fallback="/" />
          <Breadcrumbs items={[{ name: "Logos", href: "/#logos" }, { name: "Sponsors" }]} />
        </div>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          Put your product in front of developers picking their stack
        </h1>
        <p className="mt-3 max-w-2xl text-pretty text-muted-foreground sm:text-lg">
          Logoforge is where developers come for the logos of the tools they ship with. One pinned card, where they
          are already looking.
        </p>
      </div>

      <Section className="px-5 py-16 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[2fr_3fr]">
          <GalaxyCard tone={CARD_TONE} price={SPONSOR_PRICE} days={SPONSOR_DAYS} included={included} />

          <div className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Where it shows</h2>
              <p className="mt-2 text-muted-foreground">
                Two slots sit at the very start of the gallery, in the same grid as the logos — visible on every
                unfiltered visit, never inside a search result. The same card appears next to the details of every
                logo page, the pages developers land on from search engines.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Who sees it</h2>
              <p className="mt-2 text-muted-foreground">
                Front-end and full-stack developers, designers building landing pages, and AI-assisted builders looking
                for an integration logo, a shadcn component or a &ldquo;trusted by&rdquo; section.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Two kinds of cards</h2>
              <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <SponsorBadge badge="sponsored" />
                  <span>A paid slot, booked for {SPONSOR_DAYS} days.</span>
                </li>
                <li className="flex items-start gap-3">
                  <SponsorBadge badge="oss" />
                  <span>
                    A company supporting Logoforge in kind through its open-source program — credits or subscriptions
                    that keep the project running. Same card, same place, clearly labelled.
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Ground rules</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {rules.map((rule) => (
                  <li key={rule} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground" />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
