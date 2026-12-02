/**
 * Stencil logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/stenciljs) · Artwork: official-github (MIT).
 * Stencil is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const StenciljsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 512 512" {...props}><path d="M336.4 0H175.6C79 0 0 79 0 175.6v160.8C0 433 79 512 175.6 512h160.8C433 512 512 433 512 336.4V175.6C512 79 433 0 336.4 0m39.5 338.1c0 26.9-39 48.8-65.9 48.8H202c-26.9 0-65.9-21.9-65.9-48.8v-2.6h239.8zm0-56.4H202c-26.9 0-65.9-21.9-65.9-48.8v-2.6H310c26.9 0 65.9 21.9 65.9 48.8zm0-105.2H136.1v-2.6c0-26.9 39-48.8 65.9-48.8h108c26.9 0 65.9 21.9 65.9 48.8z" /></svg>;

export function StenciljsIconLogo({
  title = "Stencil",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <StenciljsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default StenciljsIconLogo;
