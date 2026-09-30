/**
 * Pinned cards (lndev model): paid sponsors ($40 for 30 days) and OSS cards —
 * companies that support Logoforge in kind through their open-source programs
 * (credits, subscriptions). v1 has no checkout: a booking is agreed by email,
 * then added here by hand. Expired entries hide themselves; empty slots show a
 * "your brand here" card linking to /sponsors.
 */
export type SponsorBadge = "sponsored" | "oss";

export type Sponsor = {
  name: string;
  url: string;
  tagline: string;
  /** Logo path: /sponsors/<file>, or an existing logo like /logos/claude/icon.svg. */
  logo: string;
  /** Dark-mode version of the logo, when the default one vanishes on dark. */
  logoDark?: string;
  /** ISO date, inclusive: the last day the card shows. */
  until: string;
  /** "sponsored" = paid slot; "oss" = in-kind support from an open-source program. */
  badge: SponsorBadge;
};

export const SPONSOR_PRICE = "$40";
export const SPONSOR_DAYS = 30;

export const sponsors: Sponsor[] = [
  // In-house products: pinned until further notice.
  {
    name: "Blockforge",
    url: "https://blockforge.terravidhal.me/?ref=logoforge",
    tagline: "shadcn/ui blocks, forged to ship",
    logo: "/sponsors/blockforge-light.svg",
    logoDark: "/sponsors/blockforge-dark.svg",
    until: "2099-12-31",
    badge: "sponsored",
  },
  {
    name: "CVMalin",
    url: "https://cvmalin.terravidhal.me/?ref=logoforge",
    tagline: "The clever CV, built to land interviews",
    logo: "/sponsors/cvmalin.svg",
    until: "2099-12-31",
    badge: "sponsored",
  },
  // Paid:  { name: "Acme", url: "https://acme.dev", tagline: "Ship faster.", logo: "/sponsors/acme.svg", until: "2026-11-01", badge: "sponsored" },
  // OSS:   { name: "Claude", url: "https://claude.com/?ref=logoforge", tagline: "Supports Logoforge through Claude for Open Source", logo: "/logos/claude/icon.svg", until: "2027-03-31", badge: "oss" },
];

export const BADGE_LABEL: Record<SponsorBadge, string> = {
  sponsored: "Sponsor",
  oss: "OSS",
};

export function activeSponsors(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  return sponsors.filter((s) => s.until >= today);
}
