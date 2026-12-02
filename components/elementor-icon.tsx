/**
 * Elementor logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/elementor) · Artwork: official-site (trademark).
 * Elementor is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ElementorIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 240 240" {...props}><g clipPath="url(#elementor-official-icon-a-official-icon)"><path fill="#ed01ee" d="M120 0C53.7 0 0 53.7 0 120s53.7 120 120 120 120-53.7 120-120S186.3 0 120 0M84 180H60V60h24zm96 0h-72v-24h72zm0-48h-72v-24h72zm0-48h-72V60h72z" /></g><defs><clipPath id="elementor-official-icon-a-official-icon"><path fill="#fff" d="M0 0h240v240H0z" /></clipPath></defs></svg>;

export function ElementorIconLogo({
  title = "Elementor",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ElementorIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ElementorIconLogo;
