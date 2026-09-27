/**
 * A slow luminous line that travels the perimeter of whatever it wraps, with a
 * star that pops at the top-right corner once per lap. Pure CSS: a rotating
 * conic-gradient masked to a thin border, plus a synced star.
 *
 * The mask's compositing corrupts text rendering of content in the SAME
 * stacking context, so the ring is kept a sibling of the content, and the
 * content lives in its own layer (.shimmer-content, z-index 1). Wrap a card or
 * a button; timing is shared via --shimmer-dur so the star lines up with the
 * line reaching the corner. Runs for everyone (no reduced-motion opt-out).
 */
export function ShimmerBorder({
  children,
  decorations,
  className,
  contentClassName,
  radius = "0px",
  duration = "6s",
}: {
  children: React.ReactNode;
  /**
   * Overlay elements rendered directly on the OUTER frame (not inside the
   * padded content layer) — e.g. corner "+" marks that must anchor to the
   * card's true corners with their negative offsets, unaffected by padding.
   */
  decorations?: React.ReactNode;
  /** Classes on the outer frame (border, bg, padding, shadow…). */
  className?: string;
  /** Classes on the inner content layer (e.g. flex for a column card). */
  contentClassName?: string;
  /** Corner radius to match the wrapped element (e.g. buttons). */
  radius?: string;
  /** One full lap (and one star pop). Keep it calm — 5–7s. */
  duration?: string;
}) {
  return (
    <div
      className={`sheen relative ${className ?? ""}`}
      style={
        {
          "--sheen-dur": duration,
          "--sheen-radius": radius,
        } as React.CSSProperties
      }
    >
      <span aria-hidden className="sheen-ring" />
      <span aria-hidden className="sheen-star" />
      {decorations}
      <div className={`sheen-content ${contentClassName ?? ""}`}>
        {children}
      </div>
    </div>
  );
}
