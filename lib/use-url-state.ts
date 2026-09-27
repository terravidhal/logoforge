"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Query-string state (?q=react&cat=ai) without useSearchParams, so the page
 * stays server-rendered: the server snapshot is empty, the browser reads the
 * real URL after hydration. Writes use replaceState — shareable, no reloads.
 */
const EVENT = "lf:url";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export function useUrlState() {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );

  const set = useCallback((key: string, value: string | null) => {
    const params = new URLSearchParams(window.location.search);
    // null removes the key; "" is a real value (e.g. an intentionally empty heading).
    if (value !== null) params.set(key, value);
    else params.delete(key);
    // Commas are valid in a query string: keep shared links readable (logos=a,b,c).
    const query = params.toString().replaceAll("%2C", ",");
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
    );
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { params: new URLSearchParams(search), set };
}
