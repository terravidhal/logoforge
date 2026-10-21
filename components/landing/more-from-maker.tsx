import { ArrowUpRight } from "lucide-react";

import { Section } from "@/components/section";
import { houseProducts } from "@/lib/sponsors";

/**
 * Every product by the same maker, always all of them: the gallery's sponsor rows have limited room, this band does
 * not. New products land here on their own (lib/house-products.json, filled by the SaaS factory).
 */
export function MoreFromMaker() {
  if (houseProducts.length === 0) return null;
  return (
    <Section>
      <div className="px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">More from the maker</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Built by the same hands as Logoforge
        </h2>
        <p className="mt-3 max-w-xl text-pretty text-muted-foreground">
          Small, focused products — each one shipped, hosted and maintained by one developer.
        </p>
        <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
          {houseProducts.map((p) => (
            <li key={p.name}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener"
                className="group flex h-full items-center gap-4 bg-background p-5 transition-colors hover:bg-card"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-card">
                  {/* eslint-disable-next-line @next/next/no-img-element -- product logo (SVG) */}
                  <img src={p.logo} alt="" loading="lazy" className={p.logoDark ? "max-h-7 max-w-8 dark:hidden" : "max-h-7 max-w-8"} />
                  {p.logoDark && (
                    // eslint-disable-next-line @next/next/no-img-element -- product logo (SVG)
                    <img src={p.logoDark} alt="" loading="lazy" className="hidden max-h-7 max-w-8 dark:block" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1 font-medium">
                    {p.name}
                    <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span className="mt-0.5 block truncate text-sm text-muted-foreground">{p.tagline}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
