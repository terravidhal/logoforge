/**
 * Coolify logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/coolify) · Artwork: official-github (Apache-2.0).
 * Coolify is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CoolifyIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 352 352" {...props}><path d="M64 256v32H32v-32zm0 0V96h32v160ZM96 96V64h224V32h32v64Zm224 192h32v64H96v-32h224z" style={{
    fill: "#452e72"
  }} /><path d="M64 256H0V64h64Zm0-192V0h256v64Zm0 192h256v64H64Z" style={{
    fill: "#864ffc"
  }} /></svg>;

export function CoolifyIconLogo({
  title = "Coolify",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CoolifyIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CoolifyIconLogo;
