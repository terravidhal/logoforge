"use client";

import Link from "next/link";
import { useRef } from "react";
import { Search, X } from "lucide-react";

import { LogoImage } from "@/components/logo/logo-image";
import { Pagination } from "@/components/pagination";
import type { Variant } from "@/lib/logos";
import { useUrlState } from "@/lib/use-url-state";

export type CategoryCard = {
  slug: string;
  name: string;
  count: number;
  copy: string;
  preview: { slug: string; name: string; variants: Variant[] }[];
  /** Every logo name in the category — so "stripe" finds Payments. */
  logoNames: string[];
};

/** 12 cards = 4 full rows at 3 columns, 6 at 2. */
const PER_PAGE = 12;

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

export function CategoryBrowser({ cards }: { cards: CategoryCard[] }) {
  const { params, set } = useUrlState();
  const q = params.get("q") ?? "";
  const needle = norm(q);

  const results = needle
    ? cards
        .map((c) => {
          if (norm(c.name).includes(needle) || norm(c.copy).includes(needle)) return { card: c, via: [] as string[] };
          const via = c.logoNames.filter((n) => norm(n).includes(needle));
          return via.length ? { card: c, via } : null;
        })
        .filter((r): r is { card: CategoryCard; via: string[] } => r !== null)
    : cards.map((card) => ({ card, via: [] as string[] }));

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number.parseInt(params.get("page") ?? "1", 10) || 1));
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const top = useRef<HTMLDivElement>(null);
  function goTo(next: number) {
    set("page", next > 1 ? String(next) : null);
    top.current?.scrollIntoView({ block: "start" });
  }
  function search(value: string) {
    set("q", value || null);
    set("page", null);
  }

  return (
    <div ref={top} className="scroll-mt-20">
      <div className="flex flex-col gap-3 border-b border-border/60 px-5 py-4 sm:flex-row sm:items-center sm:px-8">
        <label className="flex h-9 flex-1 items-center gap-2 rounded-lg border border-border bg-card px-3 focus-within:border-foreground/40">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={(e) => search(e.target.value)}
            placeholder="Search a category or a logo — payments, stripe, learning…"
            aria-label="Search categories"
            className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          {q && (
            <button type="button" onClick={() => search("")} aria-label="Clear search" className="text-muted-foreground hover:text-foreground">
              <X className="size-4" />
            </button>
          )}
        </label>
        <span className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {q ? `${results.length} / ${cards.length}` : `${cards.length} categories`}
        </span>
      </div>

      {shown.length > 0 ? (
        <ul className="grid gap-px bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(({ card: c, via }) => (
            <li key={c.slug}>
              <Link
                href={`/categories/${c.slug}`}
                className="flex h-full flex-col gap-4 bg-background p-6 transition-colors hover:bg-card"
              >
                <div className="flex h-8 items-center gap-3">
                  {c.preview.map((l) => (
                    <LogoImage
                      key={l.slug}
                      slug={l.slug}
                      name={l.name}
                      variants={l.variants}
                      className="max-h-7 max-w-7 object-contain"
                      loaderClassName="size-5"
                    />
                  ))}
                </div>
                <div>
                  <h2 className="font-medium">
                    {c.name} <span className="font-mono text-xs text-muted-foreground">{c.count || "soon"}</span>
                  </h2>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{c.copy}</p>
                  {via.length > 0 && (
                    <p className="mt-2 font-mono text-xs text-foreground">
                      contains {via.slice(0, 3).join(", ")}
                      {via.length > 3 ? ` +${via.length - 3}` : ""}
                    </p>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-5 py-16 text-center text-muted-foreground sm:px-8">
          No category or logo matches &ldquo;{q}&rdquo;.
        </p>
      )}

      {pages > 1 && <Pagination page={page} pages={pages} onChange={goTo} label="Category pages" />}
    </div>
  );
}
