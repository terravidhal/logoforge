/**
 * Google Analytics logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/google-analytics) · Artwork: official-site (trademark).
 * Google Analytics is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GoogleAnalyticsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 192 192" {...props}><path fill="none" d="M0 0h192v192H0z" /><path fill="#f9ab00" d="M130 29v132c0 14.77 10.19 23 21 23 10 0 21-7 21-23V30c0-13.54-10-22-21-22s-21 9.33-21 21" /><path fill="#e37400" d="M75 96v65c0 14.77 10.19 23 21 23 10 0 21-7 21-23V97c0-13.54-10-22-21-22s-21 9.33-21 21" /><circle cx={41} cy={163} r={21} fill="#e37400" /></svg>;

export function GoogleAnalyticsIconLogo({
  title = "Google Analytics",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GoogleAnalyticsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GoogleAnalyticsIconLogo;
