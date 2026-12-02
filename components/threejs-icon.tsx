/**
 * Three.js logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/threejs) · Artwork: official-github (MIT).
 * Three.js is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ThreejsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" strokeLinecap="square" strokeMiterlimit={10} viewBox="0 0 226.77 226.77" {...props}><g fillRule="evenodd" stroke="#000" strokeLinecap="butt" strokeLinejoin="round" strokeWidth={4}><path d="M71.984 204.863 28.771 29.923l173.23 49.874z" /><path d="m115.354 54.865 21.591 87.496-86.567-24.945z" /><path d="M93.874 129.283 83.15 85.818l43.008 12.346zM72.422 42.406 83.146 85.87 40.138 73.525zm86.012 24.777 10.724 43.465-43.008-12.346zm-64.555 62.13 10.724 43.465-43.008-12.346z" /></g></svg>;

export function ThreejsIconLogo({
  title = "Three.js",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ThreejsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ThreejsIconLogo;
