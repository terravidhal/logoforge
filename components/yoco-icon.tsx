/**
 * Yoco logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/yoco) · Artwork: official-site (trademark).
 * Yoco is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const YocoIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 36 37" {...props}><path fill="#f4f4f4" d="M0 8.5a8 8 0 0 1 8-8h20a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z" /><path stroke="#00a9e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M24.364 12.136a9 9 0 0 1 0 12.728 9 9 0 1 1 0-12.728" /><path stroke="#00a9e0" strokeLinecap="round" strokeWidth={1.5} d="m14.5 15 3.5 4.5 3.5-4.5M18 19v4" /></svg>;

export function YocoIconLogo({
  title = "Yoco",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <YocoIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default YocoIconLogo;
