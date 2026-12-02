/**
 * Marko logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/marko) · Artwork: official-github (MIT).
 * Marko is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MarkoIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 78 347 191" {...props}><path id="marko-official-icon-f-official-icon" fill="#00cffb" d="M72.6 141c1.2-2 1.2-4.6 0-6.6L49.8 95.3a3.5 3.5 0 0 0-6.2 0L.9 170.2a6.6 6.6 0 0 0 0 6.6l51.8 88.8a6.6 6.6 0 0 0 5.8 3.3h44c3.5 0 5.6-3.7 3.8-6.7l-52-88.8" /><path id="marko-official-icon-g-official-icon" fill="#7ced64" d="M114 173.5h48c2.4 0 4.6-1.3 5.8-3.4l16.1-29.1c1.2-2 1.1-4.5 0-6.6l-22.8-39a3.5 3.5 0 0 0-6.2 0l-17 30.3-26-44.4a6.6 6.6 0 0 0-5.7-3.3H62.3a4.4 4.4 0 0 0-3.8 6.7l49.8 85.5c1.2 2 3.4 3.3 5.8 3.3" /><path id="marko-official-icon-h-official-icon" fill="#ffd100" d="m221.3 173.4-51.8 88.8c-1.7 3 .4 6.6 3.8 6.6h44.2c2.3 0 4.5-1.2 5.7-3.3l52-88.7c1.2-2 1.2-4.6 0-6.7l-52-88.8a6.6 6.6 0 0 0-5.7-3.3h-44.2a4.4 4.4 0 0 0-3.8 6.7z" /><path id="marko-official-icon-i-official-icon" fill="#ff5467" d="M244.5 78h44.1c2.4 0 4.5 1.3 5.7 3.3l51.8 88.8c1.2 2 1.2 4.6 0 6.7l-51.8 88.7a6.6 6.6 0 0 1-5.7 3.3h-44.1a4.4 4.4 0 0 1-3.9-6.6l51.8-88.8-51.8-88.7c-1.7-3 .4-6.7 3.9-6.7" /><use fill="#0073d8" clipPath="url(#marko-official-icon-a-official-icon)" href="#marko-official-icon-b-official-icon" /><use fill="#00b068" clipPath="url(#marko-official-icon-c-official-icon)" href="#marko-official-icon-b-official-icon" /><use fill="#fc5c00" clipPath="url(#marko-official-icon-d-official-icon)" href="#marko-official-icon-b-official-icon" /><use fill="#cc0067" clipPath="url(#marko-official-icon-e-official-icon)" href="#marko-official-icon-b-official-icon" /><defs><clipPath id="marko-official-icon-a-official-icon"><use href="#marko-official-icon-f-official-icon" /></clipPath><clipPath id="marko-official-icon-c-official-icon"><use href="#marko-official-icon-g-official-icon" /></clipPath><clipPath id="marko-official-icon-d-official-icon"><use href="#marko-official-icon-h-official-icon" /></clipPath><clipPath id="marko-official-icon-e-official-icon"><use href="#marko-official-icon-i-official-icon" /></clipPath><path id="marko-official-icon-b-official-icon" d="M0 173.4h111.138l26.762-47.7V78H157l51 95.4h139V425H0" /></defs></svg>;

export function MarkoIconLogo({
  title = "Marko",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MarkoIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MarkoIconLogo;
