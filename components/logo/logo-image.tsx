import type { Variant } from "@/lib/logos";
import { cn } from "@/lib/utils";

/**
 * A logo file as <img>, theme-aware:
 * - color: the light file, swapped for its `-dark` variant under `.dark`
 * - mono: the currentColor file (black in <img>), inverted under `.dark`;
 *   logos without a mono fall back to the color file in grayscale.
 */
export function LogoImage({
  slug,
  name,
  variants,
  kind = "icon",
  style = "color",
  className,
  loading = "lazy",
}: {
  slug: string;
  name: string;
  variants: Variant[];
  kind?: "icon" | "wordmark";
  style?: "color" | "mono";
  className?: string;
  loading?: "lazy" | "eager";
}) {
  const src = (v: string) => `/logos/${slug}/${v}.svg`;
  const alt = `${name} ${kind === "wordmark" ? "wordmark" : "logo"}`;
  const img = (v: string, extra?: string) => (
    // eslint-disable-next-line @next/next/no-img-element -- SVG files, no optimization to gain
    <img src={src(v)} alt={alt} loading={loading} decoding="async" className={cn(className, extra)} />
  );

  if (style === "mono" && kind === "icon") {
    return variants.includes("icon-mono")
      ? img("icon-mono", "dark:invert")
      : img(variants.includes("icon-dark") ? "icon-dark" : "icon", "grayscale");
  }

  const dark = `${kind}-dark` as Variant;
  if (!variants.includes(dark)) return img(kind);
  return (
    <>
      {img(kind, "dark:hidden")}
      {img(dark, "hidden dark:block")}
    </>
  );
}
