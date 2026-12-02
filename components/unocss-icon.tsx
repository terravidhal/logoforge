/**
 * UnoCSS logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/unocss) · Artwork: official-site (MIT).
 * UnoCSS is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const UnocssIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 220 220" {...props}><path fill="#858585" d="M117.444 167.888c0-27.615 22.386-50 50-50s50 22.385 50 50-22.386 50-50 50-50-22.386-50-50" /><path fill="#ccc" d="M117.444 53c0-27.614 22.386-50 50-50s50 22.386 50 50v45a5 5 0 0 1-5 5h-90a5 5 0 0 1-5-5z" /><path fill="#4d4d4d" d="M102 167.888c0 27.614-22.386 50-50 50s-50-22.386-50-50v-45a5 5 0 0 1 5-5h90a5 5 0 0 1 5 5z" /></svg>;

export function UnocssIconLogo({
  title = "UnoCSS",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <UnocssIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default UnocssIconLogo;
