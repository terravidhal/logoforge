import Link from "next/link";

import { LogoImage } from "@/components/logo/logo-image";
import type { Variant } from "@/lib/logos";

/** Server-rendered grid of logo links — crawlable, used by category pages. */
export function LogoGrid({
  items,
}: {
  items: { slug: string; name: string; variants: Variant[] }[];
}) {
  return (
    // Borders per cell (not gap-px on a colored background) so a short last row
    // leaves plain page background; -mr/-mb hide the outer edges under the rails.
    <div className="overflow-hidden">
      <ul className="-mr-px -mb-px grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
        {items.map((item) => (
          <li key={item.slug} className="border-r border-b border-border/60">
            <Link
              href={`/logos/${item.slug}`}
              className="flex aspect-square flex-col items-center justify-center gap-3 bg-background p-3 text-xs text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
            >
              <span className="flex size-12 items-center justify-center">
                <LogoImage slug={item.slug} name={item.name} variants={item.variants} className="max-h-12 max-w-12 object-contain" />
              </span>
              <span className="line-clamp-1 max-w-full text-center">{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
