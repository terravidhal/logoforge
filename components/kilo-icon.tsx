/**
 * Kilo logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/kilo) · Artwork: official-github (MIT).
 * Kilo is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KiloIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" {...props}><path fill="#fd0" d="M0 0h32v32H0z" /><path d="M23 26v-2h3v-5l-2-2h-4v2h-3v5l2 2zm-3-6h3v3h-3zm-8-3h3v3h-3zm14-5h-3V9l-3-3h-3v3h3v3h-3v3h9z" /><path d="M0 0v32h32V0zm29 29H3V3h26z" /><path d="M15 26v-3H9v-6H6v6.188L8.813 26zM12 6h3v3h-3z" /><path d="M9 12h3v3h3v-3l-3-3H9V6H6v9h3z" /></svg>;

export function KiloIconLogo({
  title = "Kilo",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KiloIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KiloIconLogo;
