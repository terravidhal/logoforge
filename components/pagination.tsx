"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

/** Page numbers to show: always the first and last, the current one and its neighbours. */
export function pageList(page: number, pages: number): (number | "gap")[] {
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

export function Pagination({
  page,
  pages,
  onChange,
  label = "Pages",
}: {
  page: number;
  pages: number;
  onChange: (page: number) => void;
  label?: string;
}) {
  const step =
    "inline-flex h-9 items-center gap-1 rounded-lg border border-border/60 px-3 text-sm transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-40";
  return (
    <nav aria-label={label} className="flex items-center justify-center gap-1.5 border-t border-border/60 px-5 py-6 sm:px-8">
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
