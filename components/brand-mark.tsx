import { brandLPath, brandTile } from "@/lib/brand";

/** Logoforge brand mark (solid). Inherits color via currentColor (light + dark). */
export function BrandMark({
  className,
  color = "currentColor",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill={color} aria-hidden className={className} {...props}>
      <path d={brandLPath} />
      <rect {...brandTile} />
    </svg>
  );
}

/** Mark + wordmark, bold — the site's identity lockup for chrome & focal points. */
export function BrandLogo({
  className,
  markClassName = "size-5",
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 font-bold tracking-tight whitespace-nowrap ${className ?? ""}`}
    >
      <BrandMark className={markClassName} />
      Logoforge
    </span>
  );
}
