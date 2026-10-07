/**
 * Where logo SVGs are displayed from. In production they come from jsDelivr — a free CDN fed
 * by the public repo terravidhal/logoforge (the logos-data submodule), pinned to its exact
 * commit — so the hundreds of logos on a page no longer count against Vercel's Hobby quota of
 * 1,000,000 CDN requests a month (75 % used on 2026-10-07, mostly by these SVGs).
 *
 * NEXT_PUBLIC_LOGOS_CDN is set by next.config.ts only after checking that jsDelivr serves that
 * commit; otherwise (dev, or a submodule commit not pushed yet) logos stay on /logos/… as before.
 * Copy / download buttons always use the local /logos/… files (same-origin download).
 */
const cdn = process.env.NEXT_PUBLIC_LOGOS_CDN;

export function logoSrc(slug: string, file: string) {
  return cdn ? `${cdn}/${slug}/${file}.svg` : `/logos/${slug}/${file}.svg`;
}
