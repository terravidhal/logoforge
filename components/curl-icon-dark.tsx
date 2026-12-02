/**
 * curl logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/curl) · Artwork: official-site (other).
 * curl is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CurlIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1021 854" {...props}><g fill="none" stroke="#fff" strokeWidth={34} transform="translate(17 17)"><circle cx={58} cy={529} r={58} /><circle cx={58} cy={263} r={58} /><path strokeWidth={100} d="M596 101 234 721" /><circle cx={210} cy={762} r={58} /><circle cx={621} cy={58} r={58} /><path strokeWidth={100} d="M904 101 542 721" /><circle cx={929} cy={58} r={58} /><circle cx={518} cy={762} r={58} /></g></svg>;

export function CurlIconDarkLogo({
  title = "curl",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CurlIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CurlIconDarkLogo;
