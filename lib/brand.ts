/**
 * Logoforge mark geometry — the single source for the header, footer, favicon,
 * apple icon, OG image and social visuals. Blockforge's mark, made SOLID: the
 * L-bracket filled (no inner seams) + the detached tile tilted −8°, filled.
 * Sibling system: Blockforge = outline, Logoforge = solid. 24×24 grid, fill only.
 */
export const brandLPath =
  "M4 6h4.8a1.7 1.7 0 0 1 1.7 1.7v6.3h6.3a1.7 1.7 0 0 1 1.7 1.7v4.6a2.7 2.7 0 0 1-2.7 2.7H4a2.7 2.7 0 0 1-2.7-2.7V8.7A2.7 2.7 0 0 1 4 6z";

/** The detached tile, tilted around its own center. */
export const brandTile = {
  x: 14.2,
  y: 1.8,
  width: 8,
  height: 8,
  rx: 1.7,
  transform: "rotate(-8 18.2 5.8)",
} as const;
