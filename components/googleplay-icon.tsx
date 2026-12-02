/**
 * Google Play logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/googleplay) · Artwork: official-site (trademark).
 * Google Play is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GoogleplayIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 96.3 96.3" {...props}><path fill="none" d="M0 0h96v96H0z" /><path fill="#ea4335" d="M46.884 45.762 10.337 84.18l.006.023c1.121 4.171 4.967 7.243 9.534 7.243a9.9 9.9 0 0 0 5.008-1.346l.116-.069 41.138-23.509z" /><path fill="#fbbc04" d="m83.858 39.22-.035-.023-17.76-10.198-20.009 17.635 20.079 19.883L83.8 56.422c3.097-1.657 5.2-4.89 5.2-8.618 0-3.705-2.074-6.921-5.142-8.584" /><path fill="#4285f4" d="M10.335 11.264A9.5 9.5 0 0 0 10 13.78v67.886c.036.974.115 1.715.337 2.514l37.804-37.434z" /><path fill="#34a853" d="m47.154 47.723 18.915-18.73L24.978 5.398A9.96 9.96 0 0 0 19.877 4c-4.567 0-8.419 3.078-9.54 7.255l-.002.01z" /></svg>;

export function GoogleplayIconLogo({
  title = "Google Play",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GoogleplayIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GoogleplayIconLogo;
