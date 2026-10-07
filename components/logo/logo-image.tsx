"use client";

import { useCallback, useState } from "react";

import { LogoLoader } from "@/components/logo/logo-loader";
import type { Variant } from "@/lib/logos";
import { cn } from "@/lib/utils";
import { logoSrc } from "@/lib/logo-src";

/**
 * A logo file as <img>, theme-aware:
 * - color: the light file, swapped for its `-dark` variant under `.dark`
 * - mono: the currentColor file (black in <img>), inverted under `.dark`;
 *   logos without a mono fall back to the color file in grayscale.
 *
 * While the file downloads, a small brand loader holds its place (it only
 * appears after 250ms, so fast connections never see it); the logo then fades in.
 * Progressive enhancement: the server HTML shows the logo normally — only the
 * browser, once React runs, hides a logo that is still downloading. If the
 * JavaScript never loads, logos still appear (just without the loader).
 */
export function LogoImage({
  slug,
  name,
  variants,
  kind = "icon",
  style = "color",
  className,
  loading = "lazy",
  loaderClassName = "size-7",
}: {
  slug: string;
  name: string;
  variants: Variant[];
  kind?: "icon" | "wordmark";
  style?: "color" | "mono";
  className?: string;
  loading?: "lazy" | "eager";
  /** Loader size, to match the logo's (size-7 suits 40–48px logos). */
  loaderClassName?: string;
}) {
  const [pending, setPending] = useState(false);
  const done = useCallback(() => setPending(false), []);
  // Runs in the browser only: a *visible* file that hasn't finished yet gets
  // the loader. (The hidden light/dark twin is lazy and may never load.)
  const check = useCallback((node: HTMLImageElement | null) => {
    if (node && !node.complete && node.getClientRects().length > 0) setPending(true);
  }, []);

  const src = (v: string) => logoSrc(slug, v);
  const alt = `${name} ${kind === "wordmark" ? "wordmark" : "logo"}`;
  const img = (v: string, extra?: string) => (
    // eslint-disable-next-line @next/next/no-img-element -- SVG files, no optimization to gain
    <img
      ref={check}
      src={src(v)}
      alt={alt}
      loading={loading}
      decoding="async"
      onLoad={done}
      onError={done}
      className={cn(className, extra, "transition-opacity duration-300", pending && "opacity-0")}
    />
  );

  let files: React.ReactNode;
  if (style === "mono" && kind === "icon") {
    files = variants.includes("icon-mono")
      ? img("icon-mono", "dark:invert")
      : img(variants.includes("icon-dark") ? "icon-dark" : "icon", "grayscale");
  } else {
    const dark = `${kind}-dark` as Variant;
    files = variants.includes(dark) ? (
      <>
        {img(kind, "dark:hidden")}
        {img(dark, "hidden dark:block")}
      </>
    ) : (
      img(kind)
    );
  }

  return (
    // `contents`: the wrapper takes no box, so the <img> sizes against its real
    // parent exactly as before (our SVGs have a viewBox but no width/height).
    // While pending, the not-yet-painted <img> is 0×0 and the loader sits in its place.
    <span className="contents">
      {files}
      {pending && <LogoLoader label={`Loading ${alt}`} className={cn("shrink-0 text-muted-foreground/70", loaderClassName)} />}
    </span>
  );
}
