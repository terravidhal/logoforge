/**
 * Katalon logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/katalon) · Artwork: official-site (trademark).
 * Katalon is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KatalonIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 72 108" {...props}><path fill="#19d89f" d="M71.36 71.35H35.68v35.68h35.68z" /><path fill="#000" d="M35.67 0 0 35.68v35.67h35.67l35.68-35.67V0z" /></svg>;

export function KatalonIconLogo({
  title = "Katalon",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KatalonIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KatalonIconLogo;
