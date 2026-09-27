"use client";

import { useEffect } from "react";

import { ErrorState } from "@/components/error-state";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="relative mx-auto w-full max-w-6xl border-x border-border/60">
          <ErrorState reset={reset} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
