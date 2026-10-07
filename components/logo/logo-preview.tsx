"use client";

import { useState } from "react";

import { CopySvgButton, DownloadSvgButton } from "@/components/logo/svg-actions";
import type { Variant } from "@/lib/logos";
import { cn } from "@/lib/utils";
import { logoSrc } from "@/lib/logo-src";

type Bg = "light" | "dark" | "grid";

const VARIANT_LABEL: Record<Variant, string> = {
  icon: "Icon",
  "icon-dark": "Icon · dark",
  "icon-mono": "Mono",
  wordmark: "Wordmark",
  "wordmark-dark": "Wordmark · dark",
};

/**
 * The big preview: pick a variant and a background. Dark backgrounds show the
 * `-dark` file when it exists (what the component does on its own).
 */
export function LogoPreview({
  slug,
  name,
  variants,
}: {
  slug: string;
  name: string;
  variants: Variant[];
}) {
  const choices = variants.filter((v) => !v.endsWith("-dark"));
  const [variant, setVariant] = useState<Variant>(choices[0]);
  const [bg, setBg] = useState<Bg>("light");

  const darkFile = `${variant}-dark` as Variant;
  const file = bg === "dark" && variants.includes(darkFile) ? darkFile : variant;
  const src = logoSrc(slug, file);
  // Buttons keep the same-origin file: a cross-origin link ignores `download`.
  const localSrc = `/logos/${slug}/${file}.svg`;
  const invertMono = variant === "icon-mono" && bg === "dark";

  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
      <div
        className={cn(
          "relative flex h-72 items-center justify-center p-10 sm:h-80",
          bg === "light" && "bg-white",
          bg === "dark" && "bg-[#0a0a0a]",
          bg === "grid" && "bg-background bg-grid-sm",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG preview */}
        <img
          src={src}
          alt={`${name} ${variant.startsWith("wordmark") ? "wordmark" : "logo"}`}
          className={cn(
            "max-h-full object-contain",
            variant.startsWith("wordmark") ? "w-full max-w-md" : "size-40",
            invertMono && "invert",
            variant === "icon-mono" && bg === "grid" && "dark:invert",
          )}
        />
        <div className="absolute top-3 right-3 flex gap-1 rounded-lg border border-border/60 bg-background/90 p-0.5 backdrop-blur">
          <CopySvgButton src={localSrc} label={`Copy ${file}.svg`} />
          <DownloadSvgButton src={localSrc} filename={`${slug}-${file}.svg`} />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 p-3">
        <div role="radiogroup" aria-label="Variant" className="flex flex-wrap gap-1">
          {choices.map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={variant === v}
              onClick={() => setVariant(v)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs transition-colors",
                variant === v ? "bg-foreground text-background" : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {VARIANT_LABEL[v]}
            </button>
          ))}
        </div>
        <div role="radiogroup" aria-label="Background" className="flex gap-1">
          {(["light", "dark", "grid"] as const).map((b) => (
            <button
              key={b}
              type="button"
              role="radio"
              aria-checked={bg === b}
              aria-label={`${b} background`}
              title={`${b} background`}
              onClick={() => setBg(b)}
              className={cn(
                "size-6 rounded-md border transition-shadow",
                b === "light" && "bg-white",
                b === "dark" && "bg-[#0a0a0a]",
                b === "grid" && "bg-background bg-grid-sm",
                bg === b ? "border-foreground ring-2 ring-foreground/20" : "border-border",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
