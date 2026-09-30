import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { CopyButton } from "@/components/copy-button";
import { LogoGlyph } from "@/components/logo-glyph";
import { Section } from "@/components/section";
import { displayColor, mcpClients } from "@/lib/landing-logos";
import { siteUrl } from "@/lib/site";
import { Highlighted } from "@/components/logo/code-block";

const positions = [
  "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
  "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
  "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
  "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",
];

/** MCP: the editors orbit the hub; faces counter-rotate to stay upright. */
export function McpOrbit() {
  const command = `claude mcp add --transport http logoforge ${siteUrl}/mcp`;
  return (
    <Section className="overflow-hidden bg-muted/30">
      <div className="grid items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
        {/* min-w-0: the long command must truncate, not widen the column */}
        <div className="min-w-0">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Ask your editor for the logo
          </h2>
          <p className="mt-3 max-w-md text-base text-pretty text-muted-foreground sm:text-lg">
            The Logoforge MCP server lets Claude, Cursor or Windsurf search the
            set, pick a variant and write the component for you.
          </p>

          <div className="mt-8 flex max-w-lg items-center gap-1 rounded-lg border border-border/60 bg-background py-1 pr-1 pl-3 font-mono text-xs">
            <span className="shrink-0 text-muted-foreground select-none">$</span>
            <span className="truncate">
              <Highlighted code={command} lang="bash" />
            </span>
            <CopyButton value={command} label="Copy MCP command" toastMessage="MCP command copied" />
          </div>
          <p className="mt-3 max-w-lg font-mono text-xs text-muted-foreground">
            &gt; &ldquo;Add a logo cloud with Stripe, Vercel and Supabase in grayscale&rdquo;
          </p>

          <Link
            href="/docs/mcp"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            MCP setup for every editor
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div aria-hidden className="flex items-center justify-center py-8">
          <div className="relative size-72 sm:size-80">
            <div className="absolute inset-0 rounded-full border border-border" />
            <div className="absolute inset-12 rounded-full border border-dashed border-border/70 sm:inset-14" />

            <div className="absolute top-1/2 left-1/2 z-10 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-foreground/20 bg-background shadow-[0_16px_40px_-16px_color-mix(in_oklab,var(--foreground)_35%,transparent)]">
              <BrandMark className="size-7" />
            </div>

            <div className="absolute inset-0 animate-orbit">
              {positions.map((position, i) => {
                const client = mcpClients[i];
                return (
                  <div key={position} className={`absolute ${position}`}>
                    <div
                      style={client ? ({ "--brand": displayColor(client.hex) } as React.CSSProperties) : undefined}
                      className="flex size-12 items-center justify-center rounded-xl border border-border/60 bg-background text-(--brand) shadow-sm animate-orbit-reverse"
                    >
                      {client ? (
                        <LogoGlyph logo={client} className="size-6" />
                      ) : (
                        <span className="font-mono text-[10px] font-bold text-muted-foreground">MCP</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
