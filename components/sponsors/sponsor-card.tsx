import Link from "next/link";
import { Crown, Heart, Megaphone } from "lucide-react";

import { BADGE_LABEL, SPONSOR_DAYS, SPONSOR_PRICE, type Sponsor } from "@/lib/sponsors";
import { cn } from "@/lib/utils";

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
    <img src={src} alt={sponsor.name} className={cn("max-h-10 max-w-[80%] object-contain", cls)} />
  );
  return (
    <a
      href={sponsor.url}
      target="_blank"
      // In-kind support is still compensation: Google asks for rel="sponsored" either way.
      rel="sponsored noopener"
      title={`${sponsor.name} — ${sponsor.tagline}`}
      className={cn(
        "relative flex h-full flex-col items-center justify-center gap-2 bg-card p-4 text-center transition-colors hover:bg-accent",
        className,
      )}
    >
      <span className="absolute top-1.5 left-1.5">
        <SponsorBadge badge={sponsor.badge} />
      </span>
      {sponsor.logoDark ? (
        <>
          {img(sponsor.logo, "dark:hidden")}
          {img(sponsor.logoDark, "hidden dark:block")}
        </>
      ) : (
        img(sponsor.logo, "")
      )}
      <span className="line-clamp-2 text-xs text-muted-foreground">{sponsor.tagline}</span>
    </a>
  );
}
