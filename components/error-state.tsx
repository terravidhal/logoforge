"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";

import { BrandLogo } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";

/**
 * Shared error surface for route `error.tsx` boundaries — branded, with a
 * retry (Next's `reset`) and a way home. Keeps the app from ever showing a
 * raw crash screen in production.
 */
export function ErrorState({
  reset,
  title = "Something broke on our end",
  description = "This section hit an unexpected error. Nothing you did caused it — try again, and if it keeps happening, the rest of the app still works.",
  homeHref = "/",
}: {
  reset?: () => void;
  title?: string;
  description?: string;
  homeHref?: string;
}) {
  return (
    <div className="relative mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-6 py-20 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-lg mask-[radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)]"
      />
      <div className="relative flex flex-col items-center">
        <BrandLogo className="mb-8 text-lg" markClassName="size-6" />
        <p className="font-mono text-sm text-muted-foreground">error</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-sm text-pretty text-muted-foreground">
          {description}
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          {reset && (
            <Button onClick={reset}>
              <RotateCcw data-icon="inline-start" />
              Try again
            </Button>
          )}
          <Button variant="outline" render={<Link href={homeHref} />}>
            <ArrowLeft data-icon="inline-start" />
            Back home
          </Button>
        </div>
      </div>
    </div>
  );
}
