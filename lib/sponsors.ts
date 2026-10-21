/**
 * Pinned cards (lndev model): paid sponsors ($40 for 30 days) and OSS cards —
 * companies that support Logoforge in kind through their open-source programs
 * (credits, subscriptions). v1 has no checkout: a booking is agreed by email,
 * then added here by hand. Expired entries hide themselves; empty slots show a
 * "your brand here" card linking to /sponsors.
 */
import house from "./house-products.json";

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

/** Paid and OSS sponsors, added by hand once a booking is agreed. */
export const sponsors: Sponsor[] = [
  // Paid:  { name: "Acme", url: "https://acme.dev", tagline: "Ship faster.", logo: "/sponsors/acme.svg", until: "2026-11-01", badge: "sponsored" },
  // OSS:   { name: "Claude", url: "https://claude.com/?ref=logoforge", tagline: "Supports Logoforge through Claude for Open Source", logo: "/logos/claude/icon.svg", until: "2027-03-31", badge: "oss" },
];

/**
 * In-house products, pinned until further notice. Kept in a JSON file so the SaaS factory on the VPS can add each
 * new product on its own (logo in public/sponsors/, entry in lib/house-products.json).
 */
export const houseProducts: Sponsor[] = (house as Omit<Sponsor, "until" | "badge">[]).map((p) => ({
  ...p,
  until: "2099-12-31",
  badge: "sponsored" as const,
}));

/** Gallery slots per page; the last one always stays for a paid sponsor (or "your brand here"). */
const GALLERY_SLOTS = 3;

export const BADGE_LABEL: Record<SponsorBadge, string> = {
  sponsored: "Sponsor",
  oss: "OSS",
};

/** Every card that can show today: paid and OSS sponsors still running, then the in-house products. */
export function activeSponsors(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  return [...sponsors.filter((s) => s.until >= today), ...houseProducts];
}

/**
 * The gallery's pinned cards: paid sponsors first; in-house products fill what is left of the first slots, taking
 * turns day after day (the site is rebuilt every night); the last slot is never given to an in-house product, so
 * there is always room to sell.
 */
export function gallerySponsors(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  const paid = sponsors.filter((s) => s.until >= today).slice(0, GALLERY_SLOTS);
  const free = Math.max(0, GALLERY_SLOTS - 1 - paid.length);
  if (free === 0 || houseProducts.length === 0) return paid;
  const day = Math.floor(now.getTime() / 86_400_000);
  const start = day % houseProducts.length;
  const turn = [...houseProducts.slice(start), ...houseProducts.slice(0, start)];
  return [...paid, ...turn.slice(0, free)];
}
