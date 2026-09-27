"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Counts in-app page views, so a Back button knows whether the previous entry
 * in history is one of ours (go back, filters intact) or another site / a
 * fresh tab (use a sensible parent page instead).
 */
let views = 0;
/** True between a history back/forward (popstate) and the page reading it. */
let poppedBack = false;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    poppedBack = true;
  });
}

let lastPath: string | null = null;

export function NavigationTracker() {
  const pathname = usePathname();
  useEffect(() => {
    // Count real page changes only: StrictMode runs effects twice in dev.
    if (pathname === lastPath) return;
    lastPath = pathname;
    views += 1;
  }, [pathname]);
  return null;
}

export function hasInAppHistory() {
  return views > 1;
}

/**
 * Whether the current page was reached by going back/forward in history.
 * Reading it resets the flag, so only the page that just appeared sees it.
 */
export function consumeHistoryNavigation() {
  const value = poppedBack;
  poppedBack = false;
  return value;
}
