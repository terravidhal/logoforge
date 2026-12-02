/**
 * DuckDB logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/duckdb) · Artwork: official-site (trademark).
 * DuckDB is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const DuckdbIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 100 100" {...props}><path d="M50 1C22.9 1 1 22.9 1 50s21.9 49 49 49 49-21.9 49-49S77.1 1 50 1M38.3 70.3C27.1 70.3 18 61.2 18 50s9.1-20.3 20.3-20.3S58.6 38.8 58.6 50s-9.1 20.3-20.3 20.3m36.4-13.1h-9.6V42.7h9.6c4 0 7.3 3.2 7.3 7.2s-3.3 7.3-7.3 7.3" /></svg>;

export function DuckdbIconLogo({
  title = "DuckDB",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <DuckdbIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default DuckdbIconLogo;
