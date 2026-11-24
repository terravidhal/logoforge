/**
 * Framer logo — Icon · inverse (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/framer) · Artwork: official-site (trademark).
 * Framer is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FramerIconInverseLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" {...props}><path fill="#fff" d="M44.65 33.992h50.7v25.349H70zm0 25.349H70l25.35 25.35h-50.7zm0 25.35H70v25.35z" /></svg>;

export function FramerIconInverseLogo({
  title = "Framer",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FramerIconInverseLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FramerIconInverseLogo;
