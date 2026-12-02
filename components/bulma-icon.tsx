/**
 * Bulma logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/bulma) · Artwork: official-site (MIT).
 * Bulma is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BulmaIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 42 64" {...props}><path fill="#00d1b2" fillRule="evenodd" d="m0 44 3.818-28L19.091 0l19.09 20-11.454 12L42 48 19.09 64z" clipRule="evenodd" /></svg>;

export function BulmaIconLogo({
  title = "Bulma",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BulmaIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BulmaIconLogo;
