import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

import { CopyButton } from "@/components/copy-button";
import { AmbientGlow } from "@/components/landing/ambient-glow";
import { LogoGlyph } from "@/components/logo-glyph";
import { Cross } from "@/components/section";
import { Button } from "@/components/ui/button";
import { displayColor, heroLogos, type LandingLogo } from "@/lib/landing-logos";
import { cn } from "@/lib/utils";
import { Highlighted } from "@/components/logo/code-block";

const INSTALL = "npx shadcn@latest add @logoforge/stripe";
const HEADLINE = "Every logo your stack ships with";

/**
 * The wall: a 12×7 board of 96px cells that sits exactly on the bg-grid-lg
 * lines (the lg container is 1152px = 12 cells). Logos occupy the perimeter;
 * the headline slab covers the center (cols 3–10, rows 2–6).
 */
const COLS = 12;
const ROWS = 7;
const EMPTY = new Set(["1-1", "12-1", "5-1", "9-7", "1-7", "12-7", "2-4", "11-5"]);
const LIT = new Set(["3-1", "12-3", "4-7", "1-5", "10-1", "8-7"]);
const DETACHED = "11-2";

function perimeterCells() {
  const cells: string[] = [];
  for (let row = 1; row <= ROWS; row++) {
    for (let col = 1; col <= COLS; col++) {
      const edgeRow = row === 1 || row === ROWS;
      const edgeCol = col <= 2 || col >= COLS - 1;
      if ((edgeRow || edgeCol) && !EMPTY.has(`${col}-${row}`)) cells.push(`${col}-${row}`);
    }
  }
  return cells;
}

function WallCell({ cell, logo, index }: { cell: string; logo: LandingLogo; index: number }) {
  const [col, row] = cell.split("-").map(Number);
  const lit = LIT.has(cell);
  const detached = cell === DETACHED;
  const color = displayColor(logo.hex);

  return (
    <div
      style={
        {
          gridColumn: col,
          gridRow: row,
          "--brand": color,
          "--d": `${0.25 + (index % 12) * 0.045}s`,
        } as React.CSSProperties
      }
      data-glowable={lit || detached ? undefined : ""}
      className={cn(
        "lf-tile group/cell relative flex items-center justify-center",
        detached && "z-10",
      )}
    >
      <div
        title={logo.title}
        className={cn(
          "flex size-full items-center justify-center transition-colors duration-300",
          detached
            ? "size-[84px] -translate-y-3 translate-x-2 -rotate-8 rounded-xl border border-foreground/20 bg-background text-(--brand) shadow-[0_24px_48px_-20px_color-mix(in_oklab,var(--foreground)_45%,transparent)]"
            : lit
              ? "text-(--brand)"
              : "text-muted-foreground/45 duration-700 hover:bg-foreground/[0.03] hover:text-(--brand) hover:duration-300 group-data-glow/cell:bg-foreground/[0.03] group-data-glow/cell:text-(--brand)",
        )}
      >
        <LogoGlyph logo={logo} className={detached ? "size-9" : "size-7"} />
      </div>
    </div>
  );
}

function LogoWall() {
  const cells = perimeterCells();
  return (
    <div
      aria-hidden
      className="absolute inset-0 hidden grid-cols-[repeat(12,96px)] grid-rows-[repeat(7,96px)] lg:grid"
    >
      {cells.map((cell, index) => (
        <WallCell key={cell} cell={cell} index={index} logo={heroLogos[index % heroLogos.length]} />
      ))}
      <AmbientGlow />
    </div>
  );
}

export function Hero() {
  const words = HEADLINE.split(" ");
  return (
    <section className="relative overflow-hidden lg:h-[672px]">
      {/* Blueprint grid + energy pulses riding its 96px lines */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-grid-lg mask-[linear-gradient(to_bottom,black_70%,transparent)]" />
        <div className="absolute inset-0 bg-grid-sm mask-[radial-gradient(ellipse_60%_55%_at_50%_45%,black,transparent)]" />
        <div className="absolute inset-0 mask-[linear-gradient(to_bottom,black_60%,transparent)]">
          <span className="flux-x top-24 left-0" />
          <span className="flux-x top-144 left-0" style={{ "--flux-delay": "3.5s", "--flux-duration": "11s" } as React.CSSProperties} />
          <span className="flux-y top-0 left-48" style={{ "--flux-delay": "1s" } as React.CSSProperties} />
          <span className="flux-y top-0 left-240" style={{ "--flux-delay": "6s", "--flux-duration": "12s" } as React.CSSProperties} />
        </div>
      </div>

      <LogoWall />

      {/* The slab: a clean plate over the grid, pinned by construction crosses */}
      <div className="relative px-5 py-20 sm:px-8 sm:py-24 lg:absolute lg:top-24 lg:left-48 lg:flex lg:h-[480px] lg:w-[768px] lg:items-center lg:border lg:border-border/60 lg:bg-background lg:p-0">
        <Cross className="top-[-8.5px] left-[-8.5px] hidden lg:block" />
        <Cross className="top-[-8.5px] right-[-8.5px] hidden lg:block" />
        <Cross className="bottom-[-8.5px] left-[-8.5px] hidden lg:block" />
        <Cross className="right-[-8.5px] bottom-[-8.5px] hidden lg:block" />

        <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
          <p
            className="lf-rise inline-flex items-center gap-2 rounded-full border border-border/60 px-3 py-1 font-mono text-xs text-muted-foreground"
            style={{ "--d": "0.1s" } as React.CSSProperties}
          >
            <span className="size-1.5 rounded-full bg-emerald-500 animate-status" />
            Open-source logos · CC0 sources
          </p>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {/* The space must sit OUTSIDE each inline-block word, or it collapses. */}
            {words.map((word, i) => (
              <span key={i}>
                <span className="lf-word" style={{ "--w": i } as React.CSSProperties}>
                  {word}
                </span>
                {i < words.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <p
            className="lf-rise mt-5 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg"
            style={{ "--d": "0.45s" } as React.CSSProperties}
          >
            Clean SVG logos of the tools developers use — copy the SVG, paste a
            typed React component, or install it with the shadcn CLI.
          </p>

          <form
            action="/"
            method="get"
            role="search"
            className="lf-rise mt-8 flex w-full max-w-md items-center gap-2 rounded-xl border border-border bg-card p-1.5 pl-3.5 shadow-[0_12px_32px_-16px_color-mix(in_oklab,var(--foreground)_30%,transparent)] focus-within:border-foreground/40"
            style={{ "--d": "0.55s" } as React.CSSProperties}
          >
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              name="q"
              type="search"
              placeholder="Search logos — react, stripe, supabase…"
              aria-label="Search logos"
              className="h-9 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <Button type="submit" size="sm">
              Search
            </Button>
          </form>

          <div
            className="lf-rise mt-4 flex max-w-full items-center gap-1 rounded-lg border border-border/60 bg-background py-1 pr-1 pl-3 font-mono text-xs text-muted-foreground sm:text-sm"
            style={{ "--d": "0.65s" } as React.CSSProperties}
          >
            <span className="text-foreground/40 select-none">$</span>
            <span className="truncate">
              <Highlighted code={INSTALL} lang="bash" />
            </span>
            <CopyButton value={INSTALL} label="Copy install command" toastMessage="Install command copied" />
          </div>

          <Link
            href="/cloud"
            className="lf-rise mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
            style={{ "--d": "0.75s" } as React.CSSProperties}
          >
            Or build a whole logo cloud
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* Below lg: a compact tile strip instead of the wall */}
      <div aria-hidden className="relative grid grid-cols-6 border-t border-border/60 sm:grid-cols-8 lg:hidden">
        {heroLogos.slice(0, 16).map((logo, i) => (
          <div
            key={logo.slug}
            data-glowable={i % 5 === 1 ? undefined : ""}
            style={{ "--brand": displayColor(logo.hex) } as React.CSSProperties}
            className={cn(
              "flex aspect-square items-center justify-center border-border/60 transition-colors duration-700 not-last:border-r",
              i >= 12 && "hidden sm:flex",
              i % 5 === 1 ? "text-(--brand)" : "text-muted-foreground/50 data-glow:text-(--brand)",
            )}
          >
            <LogoGlyph logo={logo} className="size-6" />
          </div>
        ))}
        <AmbientGlow every={1500} max={2} />
      </div>
    </section>
  );
}
