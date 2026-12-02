/**
 * n8n logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/n8n) · Artwork: official-site (other).
 * n8n is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const N8nIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 120 48" {...props}><path fill="#000" d="M24 48c2.25 0 3-.75 3-3v-6c0-9 3-12 12-12h6c9 0 12 3 12 12v6c0 2.25.75 3 3 3s3-.75 3-3v-6c0-9 3-12 12-12h6c9 0 12 3 12 12v6c0 2.25.75 3 3 3s3-.75 3-3v-6c0-9 3-12 12-12h6c2.25 0 3-.75 3-3s-.75-3-3-3h-6c-9 0-12-3-12-12V3c0-2.25-.75-3-3-3s-3 .75-3 3v6c0 9-3 12-12 12h-6c-9 0-12-3-12-12V3c0-2.25-.75-3-3-3s-3 .75-3 3v6c0 9-3 12-12 12h-6c-9 0-12-3-12-12V3c0-2.25-.75-3-3-3s-3 .75-3 3v6c0 9-3 12-12 12H3c-2.25 0-3 .75-3 3s.75 3 3 3h6c9 0 12 3 12 12v6c0 2.25.75 3 3 3" /></svg>;

export function N8nIconLogo({
  title = "n8n",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <N8nIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default N8nIconLogo;
