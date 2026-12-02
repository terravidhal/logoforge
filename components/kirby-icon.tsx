/**
 * Kirby logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/kirby) · Artwork: official-site (trademark).
 * Kirby is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KirbyIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 42" {...props}><path d="m18 0 18 10.498v21.004L18 42 0 31.502V10.498zM2 11.693v18.614l16 9.332 16-9.332V11.693L18 2.36z" /><path d="m26 21-5 2.59V24h5v4H10v-4h5v-.437L10 21v-5l8 4.297L26 16" /></svg>;

export function KirbyIconLogo({
  title = "Kirby",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KirbyIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KirbyIconLogo;
