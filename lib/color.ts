/**
 * Brand color that stays visible on the current theme: near-black brand
 * colors (GitHub, Vercel, X…) fall back to the text color.
 */
export function displayColor(hex: string | null) {
  if (!hex) return "currentColor";
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.03 ? "currentColor" : hex;
}
