import { brandLPath, brandTile } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Brand loader — the solid Logoforge mark: the L fills from the bottom, then
 * the tile drops onto its −8° angle. Shown only after a short delay (a fast
 * connection never sees it). Inherits currentColor. Reduced-motion safe.
 */
export function LogoLoader({ className, label = "Loading" }: { className?: string; label?: string }) {
  return (
    <span role="status" aria-label={label} className={cn("lf-loader inline-flex", className)}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-full" aria-hidden>
        <path d={brandLPath} opacity={0.18} />
        <path className="lf-loader-fill" d={brandLPath} />
        <g transform={brandTile.transform}>
          <rect
            className="lf-loader-tile"
            x={brandTile.x}
            y={brandTile.y}
            width={brandTile.width}
            height={brandTile.height}
            rx={brandTile.rx}
          />
        </g>
      </svg>
    </span>
  );
}
