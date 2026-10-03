"use client";

import { useRef } from "react";
import { Search, X } from "lucide-react";

import { LogoGrid } from "@/components/logo/logo-grid";
import { Pagination } from "@/components/pagination";
import type { Variant } from "@/lib/logos";
import { useUrlState } from "@/lib/use-url-state";

type Item = { slug: string; name: string; variants: Variant[]; aliases?: string[] };

/** 96 tiles = whole rows at 3, 4, 6 and 8 columns (same page size as the home gallery). */
const PER_PAGE = 96;

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

/** A category's logos with a search box and numbered pages (?q=…&page=N). */
export function SearchableLogoGrid({ items, label }: { items: Item[]; label: string }) {
  const { params, set } = useUrlState();
  const q = params.get("q") ?? "";
  const needle = norm(q);
  const results = needle
    ? items.filter((i) => norm(i.name).includes(needle) || norm(i.slug).includes(needle) || (i.aliases ?? []).some((a) => norm(a).includes(needle)))
    : items;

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
            placeholder={`Search ${items.length} ${label} logos…`}
            aria-label={`Search ${label} logos`}
            className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          {q && (
            <button type="button" onClick={() => search("")} aria-label="Clear search" className="text-muted-foreground hover:text-foreground">
              <X className="size-4" />
            </button>
          )}
        </label>
        <span className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {q ? `${results.length} / ${items.length}` : `${items.length} logos`}
        </span>
      </div>

      {shown.length > 0 ? (
        <LogoGrid items={shown} />
      ) : (
        <p className="px-5 py-16 text-center text-muted-foreground sm:px-8">
          No {label} logo matches &ldquo;{q}&rdquo;.
        </p>
      )}

      {pages > 1 && <Pagination page={page} pages={pages} onChange={goTo} label={`${label} logo pages`} />}
    </div>
  );
}
