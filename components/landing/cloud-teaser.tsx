import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, Palette } from "lucide-react";

import { LogoGlyph } from "@/components/logo-glyph";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { cloudPreview, displayColor } from "@/lib/landing-logos";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function Segmented({ options, active }: { options: string[]; active: string }) {
  return (
    <div className="inline-flex rounded-md border border-border/60 bg-background p-0.5 text-xs">
      {options.map((option) => (
        <span
          key={option}
          className={cn(
            "rounded-[5px] px-2.5 py-1",
            option === active ? "bg-foreground text-background" : "text-muted-foreground",
          )}
        >
          {option}
        </span>
      ))}
    </div>
  );
}

/** The builder, previewed: live controls chrome + the section it outputs. */
export function CloudTeaser() {
  return (
    <Section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Your &ldquo;Trusted by&rdquo; section, in thirty seconds
          </h2>
          <p className="mt-3 text-base text-pretty text-muted-foreground sm:text-lg">
            Pick six to twelve logos, choose a layout, and copy a finished
            section — or install it with one shadcn command.
          </p>
        </div>
        <Button size="lg" className="self-start md:self-auto" render={<Link href="/cloud" />}>
          Open the builder
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        <div className="border-beam rounded-xl border border-border/60 bg-card lg:col-span-2">
          <div className="flex flex-wrap items-center gap-2 border-b border-border/60 p-4">
            <Segmented options={["Grid", "Marquee", "Bento"]} active="Grid" />
            <Segmented options={["Light", "Dark"]} active="Dark" />
            <Segmented options={["Color", "Gray"]} active="Gray" />
            <span className="ml-auto font-mono text-xs text-muted-foreground">8 / 12 logos</span>
          </div>
          <div aria-hidden className="px-6 py-10 sm:px-10">
            <p className="text-center text-sm text-muted-foreground">
              Trusted by teams shipping with
            </p>
            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border/60 bg-border/60 sm:grid-cols-4">
              {cloudPreview.map((logo) => (
                <div
                  key={logo.slug}
                  style={{ "--brand": displayColor(logo.hex) } as React.CSSProperties}
                  className="flex h-20 items-center justify-center gap-2 bg-card text-muted-foreground transition-colors duration-300 hover:text-(--brand)"
                >
                  <LogoGlyph logo={logo} className="size-5" />
                  <span className="text-sm font-semibold tracking-tight">{logo.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex-1 rounded-xl border border-border/60 bg-card p-6">
            <Palette className="size-4" />
            <h3 className="mt-3 text-sm font-medium">Grid, marquee or bento</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Light or dark, brand colors or grayscale. The preview is the code
              you get.
            </p>
          </div>
          <div className="flex-1 rounded-xl border border-border/60 bg-card p-6">
            <Code2 className="mt-0.5 size-4" />
            <h3 className="mt-3 text-sm font-medium">Code, or one command</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Copy the React section, or install it with every logo component
              it needs.
            </p>
            <a
              href={siteConfig.links.blockforge}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
            >
              Full logo sections on Blockforge
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
