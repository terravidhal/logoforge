"use client";

import { useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useMounted } from "@/lib/use-mounted";

/**
 * Premium theme toggle: the incoming theme reveals as a circle growing from the
 * button (View Transitions API, instant fallback elsewhere), the Sun/Moon
 * crossfade + rotate. Reduced-motion safe.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const ref = useRef<HTMLButtonElement>(null);
  const mounted = useMounted();

  const isDark = resolvedTheme === "dark";

  function toggle() {
    const next = isDark ? "light" : "dark";


    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    // A hidden document aborts view transitions (InvalidStateError): skip it.
    if (reduce || document.hidden || !doc.startViewTransition || !ref.current) {
      setTheme(next);
      return;
    }

    // Anchor the reveal circle on the button's center.
    const rect = ref.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const r = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const root = document.documentElement;
    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-r", `${r}px`);
    root.classList.add("theme-anim");

    const transition = doc.startViewTransition(() => setTheme(next));
    // An aborted transition rejects ready/finished; the theme still switches.
    transition.ready.catch(() => {});
    transition.finished
      .catch(() => {})
      .finally(() => root.classList.remove("theme-anim"));
  }

  return (
    <button
      ref={ref}
      onClick={toggle}
      aria-label="Toggle theme"
      className={
        className ??
        "relative flex size-9 items-center justify-center overflow-hidden rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-border hover:bg-accent hover:text-foreground"
      }
    >
      {/* Sun — visible in light */}
      <Sun
        className={`absolute size-4 transition-all duration-300 ease-out motion-reduce:transition-none ${
          mounted && isDark
            ? "-rotate-90 scale-0 opacity-0"
            : "rotate-0 scale-100 opacity-100"
        }`}
      />
      {/* Moon — visible in dark */}
      <Moon
        className={`absolute size-4 transition-all duration-300 ease-out motion-reduce:transition-none ${
          mounted && isDark
            ? "rotate-0 scale-100 opacity-100"
            : "rotate-90 scale-0 opacity-0"
        }`}
      />
    </button>
  );
}
