/**
 * Y Combinator logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/ycombinator) · Artwork: official-site (trademark).
 * Y Combinator is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const YcombinatorIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 48 48" {...props}><path fill="#f60" d="M47.999 48H0V0h47.999z" /><path fill="#fff" d="M13.901 11.784h3.759l4.836 9.748a65 65 0 0 1 1.302 2.866s.633-1.377 1.377-2.866l4.912-9.748h3.497l-8.298 15.59v9.935h-3.162v-10.12z" /></svg>;

export function YcombinatorIconLogo({
  title = "Y Combinator",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <YcombinatorIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default YcombinatorIconLogo;
