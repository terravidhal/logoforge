import { Download, FileCode2 } from "lucide-react";

import { CopyButton } from "@/components/copy-button";
import { LogoGlyph } from "@/components/logo-glyph";
import { Section } from "@/components/section";
import { displayColor, getLandingLogo } from "@/lib/landing-logos";
import { cn } from "@/lib/utils";
import { Highlighted } from "@/components/logo/code-block";

function Cell({
  title,
  description,
  className,
  children,
}: {
  title: string;
  description: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card", className)}>
      <div className="flex min-h-44 flex-1 items-center justify-center p-5">{children}</div>
      <div className="border-t border-border/60 p-5">
        <h3 className="text-sm font-medium">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

/** Terminal: the shadcn install, then the file it writes. */
function InstallDemo() {
  return (
    <div className="w-full max-w-md rounded-lg border border-border/60 bg-background font-mono text-xs leading-relaxed sm:text-[13px]">
      <div className="flex items-center gap-1.5 border-b border-border/60 px-3 py-2">
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="ml-2 text-[11px] text-muted-foreground">terminal</span>
      </div>
      <div className="space-y-1 p-3.5">
        <p>
          <span className="text-muted-foreground">$ </span>
          <Highlighted code="npx shadcn add @logoforge/vercel" lang="bash" />
        </p>
        <p className="text-muted-foreground">
          <span className="tok-string">✓</span> Created components/logos/vercel.tsx
        </p>
        <p className="pt-2">
          <Highlighted code={'<VercelLogo variant="mono" />'} lang="tsx" />
          <span className="animate-caret ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-foreground/60" />
        </p>
      </div>
    </div>
  );
}

function VariantsDemo() {
  const stripe = getLandingLogo("stripe");
  if (!stripe) return null;
  return (
    <div className="flex items-center gap-3">
      {[
        { label: "color", className: "", style: { color: stripe.hex } },
        { label: "mono", className: "text-foreground", style: undefined },
      ].map((variant) => (
        <div key={variant.label} className="flex flex-col items-center gap-2">
          <div
            style={variant.style}
            className="flex size-20 items-center justify-center rounded-xl border border-border/60 bg-background"
          >
            <LogoGlyph logo={stripe} className={cn("size-9", variant.className)} />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            {variant.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Same component, both themes: dark brand colors flip to stay visible. */
function ThemesDemo() {
  const github = getLandingLogo("github");
  if (!github) return null;
  return (
    <div className="flex overflow-hidden rounded-xl border border-border/60">
      <div className="flex size-20 items-center justify-center bg-white text-[#181717]">
        <LogoGlyph logo={github} className="size-9" />
      </div>
      <div className="flex size-20 items-center justify-center bg-[#0a0a0a] text-white">
        <LogoGlyph logo={github} className="size-9" />
      </div>
    </div>
  );
}

function SvgDemo() {
  const supabase = getLandingLogo("supabase");
  if (!supabase) return null;
  const fullSvg = supabase.colorSvg;
  const svg = `${fullSvg.slice(0, 96)}…`;
  return (
    <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center">
      <div
        style={{ "--brand": displayColor(supabase.hex) } as React.CSSProperties}
        className="flex size-20 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-background text-(--brand)"
      >
        <LogoGlyph logo={supabase} className="size-9" />
      </div>
      <div className="flex min-w-0 flex-1 items-start gap-2 rounded-lg border border-border/60 bg-background p-3 font-mono text-xs text-muted-foreground">
        <FileCode2 className="mt-0.5 size-3.5 shrink-0" />
        <code className="min-w-0 flex-1 break-all">{svg}</code>
        <CopyButton value={fullSvg} label="Copy SVG" toastMessage="SVG copied" className="-my-1.5 -mr-1.5" />
      </div>
      <div className="flex gap-2 sm:flex-col">
        {["supabase.svg", "supabase-mono.svg"].map((file) => (
          <span
            key={file}
            className="inline-flex items-center gap-1.5 rounded-md border border-border/60 bg-background px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground"
          >
            <Download className="size-3" />
            {file}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ShipWays() {
  return (
    <Section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="max-w-xl">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          One logo, every way you ship it
        </h2>
        <p className="mt-3 text-base text-pretty text-muted-foreground sm:text-lg">
          Grab the raw SVG, or let the shadcn CLI drop a typed component into
          your codebase — yours to edit, no package to update.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Cell
          title="Install as a component"
          description="One command writes a typed React file into components/logos."
          className="md:col-span-2"
        >
          <InstallDemo />
        </Cell>
        <Cell title="Color or mono" description="Brand colors, or currentColor to match your text.">
          <VariantsDemo />
        </Cell>
        <Cell title="Light and dark" description="Near-black marks flip automatically in dark mode.">
          <ThemesDemo />
        </Cell>
        <Cell
          title="Copy or download the SVG"
          description="Optimized with SVGO, unique IDs, no width or height — drop it anywhere."
          className="md:col-span-2 lg:col-span-4"
        >
          <SvgDemo />
        </Cell>
      </div>
    </Section>
  );
}
