/**
 * Vercel logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vercel) · Artwork: official-site (trademark).
 * Vercel is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VercelIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 115 100" {...props}><path fill="#fff" fillRule="evenodd" d="M57.5 0 115 100H0z" clipRule="evenodd" style={{
    fill: "#fff",
    fillOpacity: 1
  }} /></svg>;

export function VercelIconDarkLogo({
  title = "Vercel",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VercelIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VercelIconDarkLogo;
