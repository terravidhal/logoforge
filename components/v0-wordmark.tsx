/**
 * v0 logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/v0) · Artwork: official-site (trademark).
 * v0 is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const V0WordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" {...props}><path fill="#000" d="M6.1 9.46V5.52h1.52v5.03c0 .59-.48 1.07-1.07 1.07-.28 0-.56-.11-.76-.31L0 5.52h2.15zm9.9.64h-1.52V6.6l-3.5 3.5h3.5v1.52h-3.96a2.14 2.14 0 0 1-2.14-2.14V5.52H9.9v3.5l3.5-3.5H9.9V4h3.96C15.04 4 16 4.96 16 6.14z" /></svg>;

export function V0WordmarkLogo({
  title = "v0",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <V0WordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default V0WordmarkLogo;
