/**
 * Travis CI logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/travis-ci) · Artwork: official-site (trademark).
 * Travis CI is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TravisCiIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 19" {...props}><g fill="#fff" opacity={0.4}><path fillRule="evenodd" d="M6.043.752c.105 0 .205.041.28.115l5.006 5.007a.4.4 0 0 1 .115.279v11.566a.395.395 0 0 1-.394.395H6.602a.395.395 0 0 1-.395-.395V6.384a.395.395 0 0 0-.395-.395H.554a.395.395 0 0 1-.395-.394V1.146A.395.395 0 0 1 .554.752z" clipRule="evenodd" style={{
      fill: "#fff",
      fillOpacity: 1
    }} /><rect width={5.228} height={5.228} x={12.292} y={0.752} rx={0.395} style={{
      fill: "#fff",
      fillOpacity: 1
    }} /></g></svg>;

export function TravisCiIconLogo({
  title = "Travis CI",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TravisCiIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TravisCiIconLogo;
