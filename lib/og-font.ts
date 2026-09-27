/**
 * Geist for next/og images: fetched from Google Fonts as TTF, subset to the
 * exact text drawn (ImageResponse has no access to next/font).
 */
export async function loadGeist(text: string, weight: number) {
  const css = await (
    await fetch(
      `https://fonts.googleapis.com/css2?family=Geist:wght@${weight}&text=${encodeURIComponent(text)}`,
    )
  ).text();
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error("Geist font not found");
  return (await fetch(url)).arrayBuffer();
}

const cache = new Map<string, Promise<ArrayBuffer>>();

/**
 * Cached Geist covering printable ASCII — for images rendered by the hundred
 * (one OG image per logo) where refetching per image would hammer Google Fonts.
 */
export function geistAscii(weight: 400 | 700) {
  const key = String(weight);
  if (!cache.has(key)) {
    const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("") + "·—’";
    cache.set(key, loadGeist(ascii, weight));
  }
  return cache.get(key)!;
}

/** Font entries for ImageResponse: bold for headings, regular for body. */
export async function geistFonts(boldText: string, regularText: string) {
  const [bold, regular] = await Promise.all([
    loadGeist(boldText, 700),
    loadGeist(regularText, 400),
  ]);
  return [
    { name: "Geist", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
  ];
}
