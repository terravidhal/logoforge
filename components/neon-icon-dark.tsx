/**
 * Neon logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/neon) · Artwork: official-site (trademark).
 * Neon is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NeonIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" {...props}><path fill="#34d59a" d="M63 .018v63.535L38.418 42.25v21.303H0V0zM7.723 55.838h22.972V25.325l24.583 21.724V7.729L7.723 7.716z" /></svg>;

export function NeonIconDarkLogo({
  title = "Neon",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NeonIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NeonIconDarkLogo;
