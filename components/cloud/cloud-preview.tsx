import type { DropTarget } from "@/components/cloud/dnd";
import { cloudClasses as c, gridColumns, type CloudConfig } from "@/lib/cloud";
import { cn } from "@/lib/utils";
import { logoSrc } from "@/lib/logo-src";

type PreviewLogo = { slug: string; name: string; variants: string[] };

/**
 * Live preview of the generated section: same classes as the code, rendered
 * with <img> files picked for the preview theme (the page's own .dark class
 * can't be trusted inside a forced-light preview).
 */
function PreviewLogo({
  logo,
  config,
  theme,
  hero,
}: {
  logo: PreviewLogo;
  config: CloudConfig;
  theme: "light" | "dark";
  hero: boolean;
}) {
  const size = hero ? c.logoHero : c.logo;
  const has = (v: string) => logo.variants.includes(v);
  let file = "icon";
  let extra = "";
  if (config.style === "color") {
    file = theme === "dark" && has("icon-dark") ? "icon-dark" : "icon";
  } else if (has("icon-mono")) {
    // Mono <img> paints black: tint it towards muted-foreground per theme.
    file = "icon-mono";
    extra = theme === "dark" ? "invert opacity-70" : "opacity-55";
  } else {
    file = theme === "dark" && has("icon-dark") ? "icon-dark" : "icon";
    extra = "opacity-70 grayscale";
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG preview
    <img
      src={logoSrc(logo.slug, file)}
      alt={config.names ? "" : logo.name}
      draggable={false}
      className={cn(size, "max-w-[70%] object-contain", extra)}
    />
  );
}

/** Builder-only editing hooks: cells become draggable drop targets. */
export type PreviewDnd = {
  dragging: number | null;
  target: DropTarget;
  cellProps: (index: number) => React.HTMLAttributes<HTMLDivElement> & { draggable?: boolean };
};

/** The insertion bar shown on the side of the hovered cell. */
function DropBar({ dnd, index }: { dnd?: PreviewDnd; index: number }) {
  if (!dnd?.target || dnd.target.zone !== "preview" || dnd.target.index !== index) return null;
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-y-2 z-10 w-0.5 rounded-full bg-foreground",
        dnd.target.position === "before" ? "left-0" : "right-0",
      )}
    />
  );
}

export function CloudPreview({
  config,
  logos,
  theme,
  dnd,
}: {
  config: CloudConfig;
  logos: PreviewLogo[];
  theme: "light" | "dark";
  dnd?: PreviewDnd;
}) {
  // Editable cells: grab cursor, dimmed while dragged, insertion bar on hover.
  const cell = (index: number, cls: string) => ({
    ...(dnd?.cellProps(index) ?? {}),
    className: cn(
      cls,
      dnd && "relative cursor-grab active:cursor-grabbing",
      dnd?.dragging === index && "opacity-30",
    ),
  });
  const heading = config.heading.trim();
  const top = (cls: string) => (heading ? cls : cls.replace("mt-8 ", ""));
  const name = (n: string) => (config.names ? <span className={c.name}>{n}</span> : null);

  return (
    <div className={cn("overflow-hidden rounded-xl border border-border/60", theme === "dark" ? "lf-scope-dark" : "lf-scope-light")}>
      <section className={c.section}>
        <div className={c.container}>
          {heading && <p className={c.heading}>{heading}</p>}

          {config.layout === "marquee" && (
            <div className={top(c.marqueeMask)}>
              <div className={c.marqueeTrack}>
                {[...logos, ...logos].map((logo, i) => (
                  <div key={i} aria-hidden={i >= logos.length} className={c.marqueeItem}>
                    <PreviewLogo logo={logo} config={config} theme={theme} hero={false} />
                    {name(logo.name)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {config.layout === "bento" && (
            <div className={top(c.bento)}>
              {logos.map((logo, i) => (
                <div key={logo.slug} {...cell(i, i === 0 ? c.bentoHero : c.bentoCell)}>
                  <DropBar dnd={dnd} index={i} />
                  <PreviewLogo logo={logo} config={config} theme={theme} hero={i === 0} />
                  {name(logo.name)}
                </div>
              ))}
            </div>
          )}

          {config.layout === "grid" && (
            <div className={top(c.grid(logos.length))} data-cols={gridColumns(logos.length)}>
              {logos.map((logo, i) => (
                <div key={logo.slug} {...cell(i, c.gridCell)}>
                  <DropBar dnd={dnd} index={i} />
                  <PreviewLogo logo={logo} config={config} theme={theme} hero={false} />
                  {name(logo.name)}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
