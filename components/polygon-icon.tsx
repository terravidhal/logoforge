/**
 * Polygon logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/polygon) · Artwork: official-site (trademark).
 * Polygon is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PolygonIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" {...props}><rect width={32} height={32} fill="#670de5" rx={4} /><path fill="#fff" d="m20.212 7.272-5.452 3.131v9.773l-3.008 1.744-3.027-1.745v-3.49l3.027-1.728 1.946 1.129v-2.823l-1.963-1.115-5.451 3.167v6.264l5.47 3.15 5.45-3.15v-9.771l3.026-1.746 3.026 1.746v3.473l-3.026 1.76-1.963-1.138v2.81l1.945 1.12 5.504-3.13v-6.3z" /></svg>;

export function PolygonIconLogo({
  title = "Polygon",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PolygonIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PolygonIconLogo;
