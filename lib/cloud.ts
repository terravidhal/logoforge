import { componentName } from "@/logos-data/scripts/lib/names";

/**
 * Logo cloud builder — config, URL (de)serialization and the generated code.
 * Pure functions: shared by the builder UI (code tab + preview classes), the
 * /r/cloud.json registry item and the MCP `build_logo_cloud` tool, so the
 * preview, the copied code and the installed file never drift apart.
 */

export type CloudLayout = "grid" | "marquee" | "bento";
export type CloudStyle = "color" | "gray";

export type CloudConfig = {
  logos: string[];
  layout: CloudLayout;
  style: CloudStyle;
  names: boolean;
  heading: string;
};

export type CloudLogo = { slug: string; name: string; variants: string[] };

export const CLOUD_MIN = 3;
export const CLOUD_MAX = 12;
export const DEFAULT_HEADING = "Trusted by teams shipping with";

export const CLOUD_DEFAULT: CloudConfig = {
  logos: ["vercel", "stripe", "linear", "notion", "supabase", "figma", "github", "discord"],
  layout: "grid",
  style: "gray",
  names: false,
  heading: DEFAULT_HEADING,
};

const LAYOUTS: CloudLayout[] = ["grid", "marquee", "bento"];

/** Read a config from query params; unknown slugs are dropped, limits enforced. */
export function parseCloud(params: URLSearchParams, known: (slug: string) => boolean): CloudConfig {
  const raw = params.get("logos");
  const logos = raw
    ? [...new Set(raw.split(",").map((s) => s.trim()).filter(known))].slice(0, CLOUD_MAX)
    : CLOUD_DEFAULT.logos;
  const layout = params.get("layout") as CloudLayout;
  const heading = params.get("heading");
  return {
    logos: logos.length ? logos : CLOUD_DEFAULT.logos,
    layout: LAYOUTS.includes(layout) ? layout : CLOUD_DEFAULT.layout,
    style: params.get("style") === "color" ? "color" : "gray",
    names: params.get("names") === "1",
    heading: heading === null ? DEFAULT_HEADING : heading.slice(0, 80),
  };
}

/** Query string for a config (only what differs from the defaults, logos always). */
export function cloudQuery(config: CloudConfig) {
  const p = new URLSearchParams({ logos: config.logos.join(",") });
  if (config.layout !== CLOUD_DEFAULT.layout) p.set("layout", config.layout);
  if (config.style !== CLOUD_DEFAULT.style) p.set("style", config.style);
  if (config.names) p.set("names", "1");
  if (config.heading !== DEFAULT_HEADING) p.set("heading", config.heading);
  // Commas are valid in a query string: keep "logos=vercel,stripe" readable.
  return p.toString().replaceAll("%2C", ",");
}

/** Grid columns that keep rows full for 3–12 logos. */
export function gridColumns(count: number) {
  const byCount: Record<number, number> = { 3: 3, 4: 4, 5: 5, 6: 3, 7: 4, 8: 4, 9: 3, 10: 5, 11: 4, 12: 4 };
  return byCount[count] ?? 4;
}

// ── Class names (shared by the generated code and the preview) ─────────────

const SM_COLS: Record<number, string> = { 3: "sm:grid-cols-3", 4: "sm:grid-cols-4", 5: "sm:grid-cols-5" };

export const cloudClasses = {
  section: "py-16",
  container: "mx-auto max-w-5xl px-6",
  heading: "text-center text-sm text-muted-foreground",
  grid: (count: number) => `mt-8 grid grid-cols-2 border-t border-l ${SM_COLS[gridColumns(count)]}`,
  gridCell: "flex h-24 items-center justify-center gap-2.5 border-r border-b px-4",
  bento: "mt-8 grid grid-cols-2 border-t border-l sm:grid-cols-4",
  bentoHero: "col-span-2 flex h-48 items-center justify-center gap-3 border-r border-b sm:row-span-2",
  bentoCell: "flex h-24 items-center justify-center gap-2.5 border-r border-b px-4",
  marqueeMask:
    "relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
  marqueeTrack:
    "flex w-max animate-[logo-cloud-marquee_32s_linear_infinite] items-center gap-14 hover:[animation-play-state:paused] motion-reduce:animate-none",
  marqueeItem: "flex shrink-0 items-center gap-2.5",
  name: "text-sm font-semibold tracking-tight",
  logo: "h-7 w-auto",
  logoHero: "h-12 w-auto",
};

export const MARQUEE_KEYFRAMES = "@keyframes logo-cloud-marquee { to { transform: translateX(-50%); } }";

// ── Code generation ─────────────────────────────────────────────────────────

/**
 * One logo's JSX. With visible names the logo is decorative (title=""), so
 * screen readers don't hear each brand twice; without, it keeps its name.
 */
function logoElement(logo: CloudLogo, style: CloudStyle, size: string, decorative: boolean) {
  const Name = componentName(logo.slug);
  const title = decorative ? ` title=""` : "";
  if (style === "color") return `<${Name}${title} className="${size}" />`;
  return logo.variants.includes("icon-mono")
    ? `<${Name}${title} variant="mono" className="${size} text-muted-foreground" />`
    : `<${Name}${title} className="${size} opacity-70 grayscale" />`;
}

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
const jsxText = (s: string) => s.replace(/[{}<>]/g, (c) => `{"${c}"}`);

/** The full `components/logo-cloud.tsx` file for a config. */
export function cloudCode(config: CloudConfig, items: CloudLogo[]) {
  const c = cloudClasses;
  const imports = items
    .map((l) => `import { ${componentName(l.slug)} } from "@/components/logos/${l.slug}";`)
    .join("\n");

  // Per-logo JSX keeps each component's own prop types (mono only where it exists).
  const bentoHero = config.layout === "bento";
  const list = items
    .map((l, i) => {
      const size = bentoHero && i === 0 ? c.logoHero : c.logo;
      return `  { name: "${esc(l.name)}", logo: ${logoElement(l, config.style, size, config.names)} },`;
    })
    .join("\n");

  const name = config.names ? `\n              <span className="${c.name}">{name}</span>` : "";
  const heading = config.heading.trim()
    ? `\n        <p className="${c.heading}">${jsxText(config.heading.trim())}</p>`
    : "";
  // With a heading the block carries its own top margin; without, drop it.
  const top = (cls: string) => (config.heading.trim() ? cls : cls.replace(/^mt-8 /, "").replace(/ mt-8 /, " "));

  let body: string;
  if (config.layout === "marquee") {
    body = `
        <div className="${top(c.marqueeMask)}">
          <div className="${c.marqueeTrack}">
            {[...logos, ...logos].map(({ name, logo }, i) => (
              <div key={i} aria-hidden={i >= logos.length} className="${c.marqueeItem}">
                {logo}${name}
              </div>
            ))}
          </div>
          <style>{\`${MARQUEE_KEYFRAMES}\`}</style>
        </div>`;
  } else if (config.layout === "bento") {
    body = `
        <div className="${top(c.bento)}">
          {logos.map(({ name, logo }, i) => (
            <div key={name} className={i === 0 ? "${c.bentoHero}" : "${c.bentoCell}"}>
              {logo}${name}
            </div>
          ))}
        </div>`;
  } else {
    body = `
        <div className="${top(c.grid(items.length))}">
          {logos.map(({ name, logo }) => (
            <div key={name} className="${c.gridCell}">
              {logo}${name}
            </div>
          ))}
        </div>`;
  }

  return `/**
 * Logo cloud — built with Logoforge (https://logoforge.terravidhal.me/cloud).
 * Logos are trademarks of their respective owners.
 */
${imports}

const logos = [
${list}
];

export function LogoCloud() {
  return (
    <section className="${c.section}">
      <div className="${c.container}">${heading}${body}
      </div>
    </section>
  );
}
`;
}

/** shadcn command installing the section and every logo component it imports. */
export function cloudInstallCommand(siteUrl: string, config: CloudConfig) {
  return `npx shadcn@latest add "${siteUrl}/r/cloud.json?${cloudQuery(config)}"`;
}
