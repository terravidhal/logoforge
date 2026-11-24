/**
 * npm logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/npm) · Artwork: official-github (trademark).
 * npm is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NpmIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" {...props}><path d="M0 16V0h16v16ZM3 3v10h5V5h3v8h2V3Z" style={{
    fill: "#c12127"
  }} /><path d="M3 3h10v10h-2V5H8v8H3Z" style={{
    fill: "#fff"
  }} /></svg>;

export function NpmIconLogo({
  title = "npm",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NpmIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NpmIconLogo;
