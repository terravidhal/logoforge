/**
 * Plasmic logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/plasmic) · Artwork: official-site (trademark).
 * Plasmic is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PlasmicIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 500 500" {...props}><path fill="url(#plasmic-official-icon-a-official-icon)" d="M102.8 342c0-81.305 65.895-147.2 147.2-147.2S397.2 260.695 397.2 342H434c0-101.622-82.378-184-184-184S66 240.378 66 342z" /><path fill="url(#plasmic-official-icon-b-official-icon)" fillOpacity={0.6} d="M102.8 342c0-81.305 65.895-147.2 147.2-147.2S397.2 260.695 397.2 342H434c0-101.622-82.378-184-184-184S66 240.378 66 342z" /><path fill="url(#plasmic-official-icon-c-official-icon)" d="M342 342c0-50.811-41.189-92-92-92s-92 41.189-92 92h-36.8c0-71.128 57.673-128.8 128.8-128.8S378.8 270.872 378.8 342z" /><path fill="url(#plasmic-official-icon-d-official-icon)" fillOpacity={0.6} d="M342 342c0-50.811-41.189-92-92-92s-92 41.189-92 92h-36.8c0-71.128 57.673-128.8 128.8-128.8S378.8 270.872 378.8 342z" /><path fill="url(#plasmic-official-icon-e-official-icon)" d="M213.2 342c0-20.317 16.484-36.8 36.8-36.8 20.317 0 36.8 16.483 36.8 36.8h36.8c0-40.652-32.947-73.6-73.6-73.6s-73.6 32.948-73.6 73.6z" /><path fill="url(#plasmic-official-icon-f-official-icon)" fillOpacity={0.6} d="M213.2 342c0-20.317 16.484-36.8 36.8-36.8 20.317 0 36.8 16.483 36.8 36.8h36.8c0-40.652-32.947-73.6-73.6-73.6s-73.6 32.948-73.6 73.6z" /><defs><linearGradient id="plasmic-official-icon-a-official-icon" x1={66} x2={434} y1={342} y2={342} gradientUnits="userSpaceOnUse"><stop offset={0.219} stopColor="#ff2991" /><stop offset={0.792} stopColor="#9429ff" /></linearGradient><linearGradient id="plasmic-official-icon-b-official-icon" x1={250} x2={250} y1={434.096} y2={196.333} gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset={0.22} stopColor="#fff" stopOpacity={0.76} /><stop offset={0.6} stopColor="#fff" stopOpacity={0.36} /><stop offset={0.87} stopColor="#fff" stopOpacity={0.1} /><stop offset={1} stopColor="#fff" stopOpacity={0} /></linearGradient><linearGradient id="plasmic-official-icon-c-official-icon" x1={66} x2={434} y1={342} y2={342} gradientUnits="userSpaceOnUse"><stop offset={0.219} stopColor="#ff2991" /><stop offset={0.792} stopColor="#9429ff" /></linearGradient><linearGradient id="plasmic-official-icon-d-official-icon" x1={250} x2={250} y1={434.096} y2={196.333} gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset={0.22} stopColor="#fff" stopOpacity={0.76} /><stop offset={0.6} stopColor="#fff" stopOpacity={0.36} /><stop offset={0.87} stopColor="#fff" stopOpacity={0.1} /><stop offset={1} stopColor="#fff" stopOpacity={0} /></linearGradient><linearGradient id="plasmic-official-icon-e-official-icon" x1={66} x2={434} y1={342} y2={342} gradientUnits="userSpaceOnUse"><stop offset={0.219} stopColor="#ff2991" /><stop offset={0.792} stopColor="#9429ff" /></linearGradient><linearGradient id="plasmic-official-icon-f-official-icon" x1={250} x2={250} y1={434.096} y2={196.333} gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset={0.22} stopColor="#fff" stopOpacity={0.76} /><stop offset={0.6} stopColor="#fff" stopOpacity={0.36} /><stop offset={0.87} stopColor="#fff" stopOpacity={0.1} /><stop offset={1} stopColor="#fff" stopOpacity={0} /></linearGradient></defs></svg>;

export function PlasmicIconLogo({
  title = "Plasmic",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PlasmicIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PlasmicIconLogo;
