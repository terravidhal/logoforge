/**
 * D3 logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/d3) · Artwork: official-github (other).
 * D3 is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const D3IconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 116 111" {...props}><clipPath id="d3-official-icon-a-official-icon"><path d="M0 0h7.75a45.5 45.5 0 1 1 0 91H0V71h7.75a25.5 25.5 0 1 0 0-51H0zm36.251 0h32a27.75 27.75 0 0 1 21.331 45.5A27.75 27.75 0 0 1 68.251 91h-32a53.7 53.7 0 0 0 18.746-20H68.25a7.75 7.75 0 1 0 0-15.5H60.5a53.7 53.7 0 0 0 0-20h7.75a7.75 7.75 0 1 0 0-15.5H54.997A53.7 53.7 0 0 0 36.251 0" /></clipPath><linearGradient id="d3-official-icon-b-official-icon" x1={7} x2={50} y1={64} y2={107} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#f9a03c" /><stop offset={1} stopColor="#f7974e" /></linearGradient><linearGradient id="d3-official-icon-d-official-icon" x1={2} x2={87} y1={-2} y2={84} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#f26d58" /><stop offset={1} stopColor="#f9a03c" /></linearGradient><linearGradient id="d3-official-icon-c-official-icon" x1={45} x2={108} y1={-10} y2={53} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#b84e51" /><stop offset={1} stopColor="#f68e48" /></linearGradient><g clipPath="url(#d3-official-icon-a-official-icon)"><path fill="url(#d3-official-icon-b-official-icon)" d="M-128-102v300h300z" /><path fill="url(#d3-official-icon-c-official-icon)" d="M-72-102h300v300z" /><path fill="none" stroke="url(#d3-official-icon-d-official-icon)" strokeWidth={40} d="m-100-102 300 300" /></g></svg>;

export function D3IconLogo({
  title = "D3",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <D3IconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default D3IconLogo;
