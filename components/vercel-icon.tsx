/**
 * Vercel logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vercel) · Artwork: official-site (trademark).
 * Vercel is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VercelIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 115 100" {...props}><path fill="#000" fillRule="evenodd" d="M57.5 0 115 100H0z" clipRule="evenodd" style={{
    fill: "#000",
    fillOpacity: 1
  }} /></svg>;

export function VercelIconLogo({
  title = "Vercel",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VercelIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VercelIconLogo;
