"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { hasInAppHistory } from "@/components/navigation-tracker";
import { cn } from "@/lib/utils";

/**
 * Back: returns to the previous page of this site when there is one (search,
 * filters and scroll intact); otherwise goes to `fallback`, the page's parent.
 */
export function BackButton({
  fallback,
  label = "Back",
  className,
}: {
  fallback: string;
  label?: string;
  className?: string;
}) {
  const router = useRouter();
  return (
    <a
      href={fallback}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        if (hasInAppHistory()) router.back();
        else router.push(fallback);
      }}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/60 bg-background/80 pr-3 pl-2 text-sm text-muted-foreground backdrop-blur transition-colors hover:border-foreground/30 hover:text-foreground",
        className,
      )}
    >
      <ArrowLeft className="size-4" />
      {label}
    </a>
  );
}
