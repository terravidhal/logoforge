/**
 * Git logo — Icon · inverse (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/git) · Artwork: official-site (other).
 * Git is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GitIconInverseLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 78 78" {...props}><path fill="#fff" d="M42.536 76.477a5 5 0 0 1-7.072 0L1.524 42.536a5 5 0 0 1 0-7.072L24.857 12.13l8.87 8.87a6 6 0 0 0 3.126 7.546v21.615a6 6 0 1 0 5 0V29.126l8.137 8.137a6.001 6.001 0 1 0 3.536-3.535l-8.548-8.548a6.001 6.001 0 0 0-7.716-7.716l-8.87-8.87 7.071-7.07a5 5 0 0 1 7.072 0l33.94 33.94a5 5 0 0 1 0 7.072z" /></svg>;

export function GitIconInverseLogo({
  title = "Git",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GitIconInverseLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GitIconInverseLogo;
