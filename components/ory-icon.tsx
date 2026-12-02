/**
 * Ory logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/ory) · Artwork: official-site (trademark).
 * Ory is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OryIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 300 300" {...props}><g fill="#5528ff" clipPath="url(#ory-official-icon-a-official-icon)"><path d="M150 96c-29.829 0-54 24.171-54 54s24.171 54 54 54 54-24.171 54-54-24.171-54-54-54m0-58 54 25.732V86l-54-25.732L96 86V63.732zm0 224-54-25.732V214l54 25.732L204 214v22.268z" /></g><defs><clipPath id="ory-official-icon-a-official-icon"><path fill="#fff" d="M96 38h108v224H96z" /></clipPath></defs></svg>;

export function OryIconLogo({
  title = "Ory",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OryIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OryIconLogo;
