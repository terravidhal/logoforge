/**
 * Figma logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/figma) · Artwork: official-site (trademark).
 * Figma is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FigmaIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" {...props}><path fill="#24cb71" d="M12 52c0-5.523 4.477-10 10-10h10v10c0 5.523-4.477 10-10 10s-10-4.477-10-10" /><path fill="#ff7237" d="M32 2v20h10c5.523 0 10-4.477 10-10S47.523 2 42 2z" /><circle cx={41.917} cy={32} r={10} fill="#00b6ff" /><path fill="#ff3737" d="M12 12c0 5.523 4.477 10 10 10h10V2H22c-5.523 0-10 4.477-10 10" /><path fill="#874fff" d="M12 32c0 5.523 4.477 10 10 10h10V22H22c-5.523 0-10 4.477-10 10" /></svg>;

export function FigmaIconLogo({
  title = "Figma",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FigmaIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FigmaIconLogo;
