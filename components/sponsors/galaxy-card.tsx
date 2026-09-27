import { Check, Megaphone } from "lucide-react";

import { ContactEmail } from "@/components/contact-email";

export type GalaxyTone = "neon" | "mono";

/** Deterministic PRNG: the galaxy is identical on every render (no hydration drift). */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

type Star = { x: number; y: number; r: number; o: number; c: number };

/**
 * A spiral galaxy drawn point by point: logarithmic arms of dust, a halo of
 * scattered stars, and a glowing core. Computed once, on the server.
 */
function galaxyStars(): Star[] {
  const rand = rng(42);
  const stars: Star[] = [];
  const ARMS = 3;
  for (let arm = 0; arm < ARMS; arm++) {
    for (let i = 0; i < 170; i++) {
      const t = i / 170;
      const radius = 6 + t * 104;
      const theta = (arm * 2 * Math.PI) / ARMS + t * 4.2 + (rand() - 0.5) * 0.55 * (1 - t * 0.5);
      const spread = (rand() - 0.5) * (4 + t * 16);
      stars.push({
        x: Math.cos(theta) * radius + spread,
        y: Math.sin(theta) * radius + spread,
        r: 0.35 + rand() * (1.4 - t),
        o: 0.25 + (1 - t) * 0.6 * rand() + 0.15,
        c: rand() < 0.25 ? 1 : 0,
      });
    }
  }
  for (let i = 0; i < 90; i++) {
    const radius = rand() * 118;
    const theta = rand() * Math.PI * 2;
    stars.push({ x: Math.cos(theta) * radius, y: Math.sin(theta) * radius, r: 0.3 + rand() * 0.6, o: 0.2 + rand() * 0.4, c: 0 });
  }
  return stars;
}

const STARS = galaxyStars();

/** Palette per tone: [dust, accent dust, core]. */
const PALETTE: Record<GalaxyTone, [string, string, string]> = {
  neon: ["#a5b4fc", "#c084fc", "#e0e7ff"],
  mono: ["#e4e4e7", "#ffffff", "#ffffff"],
};

function Galaxy({ tone }: { tone: GalaxyTone }) {
  const [dust, accent, core] = PALETTE[tone];
  return (
    <div aria-hidden className="lf-galaxy">
      <svg viewBox="-120 -120 240 240" className="lf-galaxy-spin size-full">
        <defs>
          <radialGradient id={`galaxy-core-${tone}`}>
            <stop offset="0%" stopColor={core} stopOpacity={0.95} />
            <stop offset="18%" stopColor={accent} stopOpacity={0.45} />
            <stop offset="55%" stopColor={dust} stopOpacity={0.08} />
            <stop offset="100%" stopColor={dust} stopOpacity={0} />
          </radialGradient>
        </defs>
        <ellipse cx={0} cy={0} rx={70} ry={70} fill={`url(#galaxy-core-${tone})`} />
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x.toFixed(2)} cy={s.y.toFixed(2)} r={s.r.toFixed(2)} fill={s.c ? accent : dust} opacity={s.o.toFixed(2)} />
        ))}
        <circle cx={0} cy={0} r={5} fill={core} />
      </svg>
    </div>
  );
}

/** A few background stars that twinkle, placed away from the galaxy. */
const TWINKLES = [
  { top: "18%", left: "12%", d: "0s" },
  { top: "44%", left: "82%", d: "1.1s" },
  { top: "62%", left: "8%", d: "2.3s" },
  { top: "78%", left: "58%", d: "0.6s" },
  { top: "90%", left: "22%", d: "1.8s" },
  { top: "34%", left: "46%", d: "2.9s" },
];

/**
 * The sponsors offer: a neon-edged card holding a slowly turning spiral galaxy
 * in its top-right corner, clear of the text. "neon" = blue/violet, "mono" =
 * the site's black and white.
 */
export function GalaxyCard({
  tone,
  price,
  days,
  included,
}: {
  tone: GalaxyTone;
  price: string;
  days: number;
  included: string[];
}) {
  return (
    <div className={`lf-space-card lf-space-${tone}`}>
      <div className="lf-space-inner">
        <Galaxy tone={tone} />
        {TWINKLES.map((t) => (
          <span key={`${t.top}-${t.left}`} aria-hidden className="lf-twinkle" style={{ top: t.top, left: t.left, animationDelay: t.d }} />
        ))}
        <div className="relative z-[3] p-8">
          <Megaphone className="lf-space-accent size-5" />
          <p className="mt-6 font-mono text-xs text-zinc-400">Pinned sponsor card</p>
          <p className="mt-2 flex items-baseline gap-2">
            <span className="lf-space-price text-5xl font-semibold tracking-tight">{price}</span>
            <span className="text-zinc-400">/ {days} days</span>
          </p>
          <ul className="mt-6 space-y-2.5 text-sm">
            {included.map((item) => (
              <li key={item} className="flex gap-2.5">
                <Check className="lf-space-accent mt-0.5 size-4 shrink-0" />
                <span className="text-zinc-300">{item}</span>
              </li>
            ))}
          </ul>
          <ContactEmail
            subject="Logoforge sponsorship"
            className="lf-space-button mt-8 inline-flex h-10 w-full items-center justify-center rounded-lg px-4 text-sm font-medium"
          >
            Book a slot by email
          </ContactEmail>
          <p className="mt-3 text-center text-xs text-zinc-500">
            Send your product name, link, logo and preferred start date. We reply with availability and a payment link.
          </p>
        </div>
      </div>
    </div>
  );
}
