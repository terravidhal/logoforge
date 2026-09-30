"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { docsNav } from "@/lib/docs-nav";
import { cn } from "@/lib/utils";

/** Previous / next page at the bottom of every docs page, in sidebar order. */
export function DocsPager() {
  const pathname = usePathname();
  const index = docsNav.findIndex((item) => item.href === pathname);
  if (index === -1) return null;
  const prev = docsNav[index - 1];
  const next = docsNav[index + 1];

  const card =
    "group flex flex-col gap-1 rounded-xl border border-border/60 p-4 transition-colors hover:border-foreground/30 hover:bg-card";
  return (
    <nav aria-label="Docs pages" className="mt-16 grid max-w-3xl gap-3 border-t border-border/60 pt-8 sm:grid-cols-2">
      {prev ? (
        <Link href={prev.href} className={card}>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            Previous
          </span>
          <span className="font-medium">{prev.label}</span>
        </Link>
      ) : (
        <span className="max-sm:hidden" />
      )}
      {next && (
        <Link href={next.href} className={cn(card, "sm:items-end sm:text-right")}>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            Next
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="font-medium">{next.label}</span>
        </Link>
      )}
    </nav>
  );
}
