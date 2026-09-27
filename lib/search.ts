import type { CatalogItem } from "@/lib/logos";

/** "Next.js" / "next-js" / "nextjs" all compare equal. */
export function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9+#]/g, "");
}

/**
 * Instant client-side ranking: exact name > name prefix > name contains >
 * alias > slug > category. Returns items in relevance order.
 */
export function searchCatalog(items: CatalogItem[], query: string) {
  const q = normalize(query);
  if (!q) return items;
  const scored: { item: CatalogItem; score: number }[] = [];
  for (const item of items) {
    const name = normalize(item.name);
    const aliases = item.aliases.map(normalize);
    let score = 0;
    if (name === q || aliases.includes(q)) score = 100;
    else if (name.startsWith(q)) score = 80;
    else if (aliases.some((a) => a.startsWith(q))) score = 70;
    else if (name.includes(q)) score = 60;
    else if (normalize(item.slug).includes(q) || aliases.some((a) => a.includes(q))) score = 40;
    else if (item.categories.some((c) => normalize(c).startsWith(q))) score = 20;
    if (score) scored.push({ item, score: score - name.length / 100 });
  }
  return scored.sort((a, b) => b.score - a.score).map((s) => s.item);
}
