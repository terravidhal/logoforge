"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";

import { CopySvgButton, DownloadSvgButton } from "@/components/logo/svg-actions";
import { LogoImage } from "@/components/logo/logo-image";
import { SponsorCard } from "@/components/sponsors/sponsor-card";
import type { Sponsor } from "@/lib/sponsors";
import { consumeHistoryNavigation } from "@/components/navigation-tracker";
import type { CatalogItem } from "@/lib/logos";
import { searchCatalog } from "@/lib/search";
import { siteConfig } from "@/lib/site";
import { useUrlState } from "@/lib/use-url-state";
import { cn } from "@/lib/utils";

/** Tiles per page: 96 fills whole rows at 3, 4, 6 and 8 columns (sponsor cards included). */
const PAGE_TILES = 96;

type Props = {
  items: CatalogItem[];
  categories: { slug: string; name: string; count: number }[];
  /** Pinned first in the unfiltered grid; free slots invite a sponsor. */
  sponsors?: Sponsor[];
};

const SPONSOR_SLOTS = 3;

function Tile({
  item,
  style,
  onOpen,
}: {
  item: CatalogItem;
  style: "color" | "mono";
  onOpen: () => void;
}) {
  const file = style === "mono" && item.variants.includes("icon-mono") ? "icon-mono" : "icon";
  return (
    <div className="group relative flex aspect-square flex-col items-center justify-center gap-3 bg-background p-3 transition-colors hover:bg-card">
      <Link
        href={`/logos/${item.slug}`}
        onClick={onOpen}
        className="absolute inset-0 z-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        aria-label={`${item.name} logo`}
      />
      <div className="pointer-events-none flex size-12 items-center justify-center">
        <LogoImage
          slug={item.slug}
          name={item.name}
          variants={item.variants}
          style={style}
          className="max-h-12 max-w-12 object-contain"
        />
      </div>
      <span className="pointer-events-none line-clamp-1 max-w-full text-center text-xs text-muted-foreground group-hover:text-foreground">
        {item.name}
      </span>
      <div className="absolute top-1.5 right-1.5 z-10 flex gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 max-md:hidden">
        <CopySvgButton src={`/logos/${item.slug}/${file}.svg`} label={`Copy ${item.name} SVG`} />
        <DownloadSvgButton src={`/logos/${item.slug}/${file}.svg`} filename={`${item.slug}.svg`} />
      </div>
    </div>
  );
}

export function Gallery({ items, categories, sponsors = [] }: Props) {
  const { params, set } = useUrlState();
  const q = params.get("q") ?? "";
  const cat = params.get("cat") ?? "";
  const style = params.get("style") === "mono" ? "mono" : "color";

  const results = useMemo(() => {
    const inCategory = cat ? items.filter((i) => i.categories.includes(cat)) : items;
    return searchCatalog(inCategory, q);
  }, [items, q, cat]);

  // Pagination (?page=N): sponsor cards take the first slots of every page of
  // the plain gallery, so a page always holds PAGE_TILES tiles.
  const withSponsors = !q && !cat;
  const perPage = withSponsors ? PAGE_TILES - SPONSOR_SLOTS : PAGE_TILES;
  const pages = Math.max(1, Math.ceil(results.length / perPage));
  const page = Math.min(pages, Math.max(1, Number.parseInt(params.get("page") ?? "1", 10) || 1));

  const section = useRef<HTMLElement>(null);
  function goTo(next: number) {
    set("page", next > 1 ? String(next) : null);
    section.current?.scrollIntoView({ block: "start" });
  }
  // A new search or category starts again at page 1.
  function filter(key: "q" | "cat", value: string | null) {
    set(key, value);
    set("page", null);
  }

  // Back from a logo page: restore where the visitor was (the page number is
  // in the URL), so they land on the tile they opened.
  const memoryKey = () => `lf:gallery${window.location.search}`;
  const saved = useSyncExternalStore(
    () => () => {},
    () => sessionStorage.getItem(memoryKey()) ?? "",
    () => "",
  );
  function remember() {
    sessionStorage.setItem(memoryKey(), JSON.stringify({ y: window.scrollY, t: Date.now() }));
  }
  useEffect(() => {
    if (!saved) return;
    // Read once, then forget. Only a real "back" (browser arrow or our Back
    // button) replays it — a fresh visit to the home page starts at the top.
    sessionStorage.removeItem(memoryKey());
    if (!consumeHistoryNavigation()) return;
    const { y, t } = JSON.parse(saved) as { y: number; t: number };
    if (Date.now() - t > 10 * 60_000) return;
    requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, y)));
  }, [saved]);

  // Arriving from the hero search (/?q=…): bring the results into view once.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("q")) {
      section.current?.scrollIntoView({ block: "start" });
    }
  }, []);

  const shown = results.slice((page - 1) * perPage, page * perPage);
  const total = cat ? items.filter((i) => i.categories.includes(cat)).length : items.length;

  return (
    <section ref={section} id="logos" className="scroll-mt-14">
      {/* Controls: sticky under the header */}
      <div className="sticky top-14 z-20 border-b border-border/60 bg-background/90 backdrop-blur-md">
        <div className="flex flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center sm:px-8">
          <label className="flex h-9 flex-1 items-center gap-2 rounded-lg border border-border bg-card px-3 focus-within:border-foreground/40">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              type="search"
              value={q}
              onChange={(e) => filter("q", e.target.value || null)}
              placeholder={`Search ${items.length} logos…`}
              aria-label="Search logos"
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button type="button" onClick={() => filter("q", null)} aria-label="Clear search" className="text-muted-foreground hover:text-foreground">
                <X className="size-4" />
              </button>
            )}
          </label>
          <div className="flex items-center gap-3">
            <div role="radiogroup" aria-label="Logo style" className="inline-flex rounded-lg border border-border/60 bg-card p-0.5 text-xs">
              {(["color", "mono"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={style === s}
                  onClick={() => set("style", s === "mono" ? "mono" : null)}
                  className={cn(
                    "rounded-md px-3 py-1.5 capitalize transition-colors",
                    style === s ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
              {q ? `${results.length} / ${total}` : `${total} logos`}
            </span>
          </div>
        </div>

        <div className="flex gap-1.5 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:px-8">
          {[{ slug: "", name: "All", count: items.length }, ...categories.filter((c) => c.count > 0)].map((c) => (
            <button
              key={c.slug || "all"}
              type="button"
              onClick={() => filter("cat", c.slug || null)}
              aria-pressed={cat === c.slug}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors",
                cat === c.slug
                  ? "border-foreground bg-foreground text-background"
                  : "border-border/60 text-muted-foreground hover:border-foreground/30 hover:text-foreground",
              )}
            >
              {c.name}
              <span className="tabular-nums opacity-60">{c.count}</span>
            </button>
          ))}
        </div>
      </div>

      {shown.length > 0 ? (
        <div className="overflow-hidden">
          <ul className="-mr-px -mb-px grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {/* Sponsor slots: only on the plain gallery, never inside a search or filter. */}
            {withSponsors &&
              Array.from({ length: SPONSOR_SLOTS }, (_, i) => (
                <li key={`sponsor-${i}`} className="aspect-square border-r border-b border-border/60">
                  <SponsorCard sponsor={sponsors[i]} />
                </li>
              ))}
            {shown.map((item) => (
              <li key={item.slug} className="border-r border-b border-border/60">
                <Tile item={item} style={style} onOpen={remember} />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="px-5 py-20 text-center sm:px-8">
          <p className="text-lg font-medium">No logo for &ldquo;{q}&rdquo; yet</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Request it on GitHub — include a link to the official brand assets.
          </p>
          <a
            href={`${siteConfig.links.github}/issues/new?title=${encodeURIComponent(`Logo request: ${q}`)}`}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-accent"
          >
            Request &ldquo;{q}&rdquo;
          </a>
        </div>
      )}
      {pages > 1 && <Pagination page={page} pages={pages} onChange={goTo} />}
    </section>
  );
}

/** Page numbers to show: always the first and last, the current one and its neighbours. */
function pageList(page: number, pages: number): (number | "gap")[] {
  const keep = new Set([1, pages, page - 1, page, page + 1].filter((p) => p >= 1 && p <= pages));
  if (page <= 3) [2, 3, 4].forEach((p) => p < pages && keep.add(p));
  if (page >= pages - 2) [pages - 3, pages - 2, pages - 1].forEach((p) => p > 1 && keep.add(p));
  const sorted = [...keep].sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(p - sorted[i - 1] === 2 ? p - 1 : "gap");
    out.push(p);
  });
  return out;
}

function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (page: number) => void }) {
  const step =
    "inline-flex h-9 items-center gap-1 rounded-lg border border-border/60 px-3 text-sm transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-40";
  return (
    <nav aria-label="Logo pages" className="flex items-center justify-center gap-1.5 border-t border-border/60 px-5 py-6 sm:px-8">
      <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1} className={step}>
        <ChevronLeft className="size-4" />
        <span className="max-sm:sr-only">Previous</span>
      </button>
      <ol className="flex items-center gap-1">
        {pageList(page, pages).map((p, i) =>
          p === "gap" ? (
            <li key={`gap-${i}`} aria-hidden className="px-1 text-sm text-muted-foreground">
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                onClick={() => onChange(p)}
                aria-current={p === page ? "page" : undefined}
                aria-label={`Page ${p}`}
                className={cn(
                  "inline-flex size-9 items-center justify-center rounded-lg font-mono text-sm tabular-nums transition-colors",
                  p === page ? "bg-foreground text-background" : "text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                {p}
              </button>
            </li>
          ),
        )}
      </ol>
      <button type="button" onClick={() => onChange(page + 1)} disabled={page === pages} className={step}>
        <span className="max-sm:sr-only">Next</span>
        <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
