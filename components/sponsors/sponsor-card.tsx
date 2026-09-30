import Link from "next/link";
import { ArrowUpRight, Crown, Heart, Megaphone } from "lucide-react";

import { BADGE_LABEL, SPONSOR_DAYS, SPONSOR_PRICE, type Sponsor } from "@/lib/sponsors";
import { cn } from "@/lib/utils";

/** Gold coin on a premium tile: icon only, unrolls to its label when the tile is hovered. */
export function SponsorCoin({ badge }: { badge: Sponsor["badge"] }) {
  const Icon = badge === "oss" ? Heart : Crown;
  return (
    <span className="lf-gold-coin font-mono text-[9px] font-semibold tracking-wider uppercase">
      <Icon className="size-3 shrink-0" aria-hidden />
      <span className="lf-gold-coin-label">{BADGE_LABEL[badge]}</span>
    </span>
  );
}

/** Gold badge: a crown for paid sponsors, a heart for open-source supporters. */
export function SponsorBadge({ badge }: { badge: Sponsor["badge"] }) {
  const Icon = badge === "oss" ? Heart : Crown;
  return (
    <span className="lf-gold-badge inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider uppercase">
      <Icon className="size-2.5" />
      {BADGE_LABEL[badge]}
    </span>
  );
}

/** A pinned sponsor or OSS card, or — when the slot is free — an invitation to take it. */
export function SponsorCard({ sponsor, className }: { sponsor?: Sponsor; className?: string }) {
  if (!sponsor) {
    return (
      <Link
        href="/sponsors"
        className={cn(
          "group flex h-full flex-col items-center justify-center gap-2 border border-dashed border-border bg-background p-4 text-center transition-colors hover:border-foreground/40 hover:bg-card",
          className,
        )}
      >
        <Megaphone className="size-5 text-muted-foreground transition-colors group-hover:text-foreground" />
        <span className="text-xs font-medium">Your brand here</span>
        <span className="font-mono text-[10px] text-muted-foreground">
          {SPONSOR_PRICE} / {SPONSOR_DAYS} days
        </span>
      </Link>
    );
  }
  const img = (src: string, cls: string) => (
    // eslint-disable-next-line @next/next/no-img-element -- sponsor artwork
    <img src={src} alt={sponsor.name} className={cn("max-h-8 max-w-[70%] object-contain", cls)} />
  );
  return (
    <a
      href={sponsor.url}
      target="_blank"
      // In-kind support is still compensation: Google asks for rel="sponsored" either way.
      rel="sponsored noopener"
      title={`${sponsor.name} — ${sponsor.tagline}`}
      aria-label={`${sponsor.name} (${BADGE_LABEL[sponsor.badge]}) — ${sponsor.tagline}. Opens in a new tab.`}
      className={cn("lf-premium flex h-full flex-col items-center justify-center gap-1.5 px-4 pt-8 pb-3 text-center", className)}
    >
      <span className="absolute top-2 left-2 z-[4]">
        <SponsorCoin badge={sponsor.badge} />
      </span>
      <ArrowUpRight className="lf-premium-arrow absolute top-2 right-2 z-[4] size-3.5 text-muted-foreground" aria-hidden />
      <span className="lf-premium-logo flex w-full flex-col items-center gap-1.5">
        {sponsor.logoDark ? (
          <>
            {img(sponsor.logo, "dark:hidden")}
            {img(sponsor.logoDark, "hidden dark:block")}
          </>
        ) : (
          img(sponsor.logo, "")
        )}
        <span className="text-xs font-medium">{sponsor.name}</span>
        <span className="line-clamp-2 text-[10px] leading-snug text-muted-foreground">{sponsor.tagline}</span>
      </span>
    </a>
  );
}
