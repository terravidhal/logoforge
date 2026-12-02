/**
 * Coolify logo — Icon · mono (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/coolify) · Artwork: official-github (Apache-2.0).
 * Coolify is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CoolifyIconMonoLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 352 352" {...props}><path d="M63.996 64V0h256v64Zm0 192h-64V64h64Zm0 0h256v64h-256Zm32-160V71.067h231.066V32h24.934v64zm0 0v152.533H71.063V96ZM56.93 263.066V288H31.997v-24.934ZM351.996 352h-256v-24.934h231.066V288h24.934z" /></svg>;

export function CoolifyIconMonoLogo({
  title = "Coolify",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CoolifyIconMonoLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CoolifyIconMonoLogo;
