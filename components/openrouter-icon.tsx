/**
 * OpenRouter logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/openrouter) · Artwork: official-site (trademark).
 * OpenRouter is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OpenrouterIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1024 730" {...props}><path fill="#7624f4" d="M795.893 0c119.883 0 217.057 97.996 217.057 218.88s-97.174 218.88-217.057 218.88L1011.2 654.869c27.35 27.578 7.98 74.731-30.696 74.731H361.77C161.97 729.6 0 566.273 0 364.8S161.97 0 361.77 0zM361.77 145.92c-119.88 0-217.062 97.996-217.062 218.88S241.89 583.68 361.77 583.68c119.879 0 217.061-97.996 217.061-218.88S481.649 145.92 361.77 145.92" /></svg>;

export function OpenrouterIconLogo({
  title = "OpenRouter",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OpenrouterIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OpenrouterIconLogo;
