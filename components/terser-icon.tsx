/**
 * Terser logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/terser) · Artwork: official-site (trademark).
 * Terser is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TerserIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" {...props}><path fill="#ffc843" d="m256 329 63 36v128H193V365zm63-182V19H193v128l63 36z" /><path fill="#ff350f" d="m256 183 63-36v73zm-63 109v73l63-36z" /><path fill="#ff4338" d="M319 220v-73l110-64 63 109-111 64zm-189 36L19 320l63 109 111-64v-73z" /><path fill="#002f32" d="m319 220 62 36-62 36zm-126 0-63 36 63 36z" /><path fill="#00b3e3" d="m193 220-63 36-111-64L83 83l110 64zm126 72v73l110 64 63-109-111-64z" /><path fill="#008c3c" d="M319 292v73l-63-36zm-63-109-63-36v73z" /><path fill="#00250d" d="m256 183-63 37v72l63 37 63-37v-72z" /></svg>;

export function TerserIconLogo({
  title = "Terser",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TerserIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TerserIconLogo;
