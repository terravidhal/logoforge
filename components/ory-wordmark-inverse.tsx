/**
 * Ory logo — Wordmark · inverse (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/ory) · Artwork: official-site (trademark).
 * Ory is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OryWordmarkInverseLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 44 17" {...props}><g fill="#fff"><path d="M36.015 16.764h-3.422l4.015-7.993L32.593.764h3.422l2.289 4.602 2.35-4.602H44z" /><path fillRule="evenodd" d="M25.803 10.486a4.94 4.94 0 0 0 3.593-4.732v-.076C29.373 2.958 27.184.764 24.49.764h-6.416v2.88l2.415 3.97h-2.407v9.15H21.1V10.66h1.268l3.71 6.103h3.55zM24.052 7.62h.445a1.897 1.897 0 0 0 1.887-1.905 1.897 1.897 0 0 0-1.887-1.905H21.72zM8 .764c-4.419 0-8 3.58-8 8a8 8 0 0 0 8 8c4.42 0 8-3.581 8-8s-3.58-8-8-8m-4.952 8a4.952 4.952 0 1 0 9.904 0 4.952 4.952 0 0 0-9.904 0" clipRule="evenodd" /></g></svg>;

export function OryWordmarkInverseLogo({
  title = "Ory",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OryWordmarkInverseLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OryWordmarkInverseLogo;
