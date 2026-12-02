/**
 * Preact logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/preact) · Artwork: official-site (trademark).
 * Preact is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PreactIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="-256 -256 512 512" {...props}><path fill="#673ab8" d="m0-256 221.703 128v256L0 256l-221.703-128v-256z" /><ellipse fill="none" stroke="#fff" strokeWidth={16} rx={75} ry={196} transform="rotate(52.5)" /><ellipse fill="none" stroke="#fff" strokeWidth={16} rx={75} ry={196} transform="rotate(-52.5)" /><circle r={34} fill="#fff" /></svg>;

export function PreactIconLogo({
  title = "Preact",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PreactIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PreactIconLogo;
