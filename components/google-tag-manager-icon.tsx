/**
 * Google Tag Manager logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/google-tag-manager) · Artwork: official-site (trademark).
 * Google Tag Manager is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GoogleTagManagerIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" aria-label="tag-manager icon" className="google-tag-manager-official-icon-gmp-product-icon google-tag-manager-official-icon-gmp-product-icon--fixed" data-name="tag-manager_icon" viewBox="0 0 48 48" {...props}><path d="m28.1 45.74-8.17-8.18 17.55-17.73 8.32 8.32z" className="google-tag-manager-official-icon-blue-11" /><path d="m28.16 10.51-8.32-8.32L2.2 19.83a5.88 5.88 0 0 0 0 8.32l17.64 17.64 8.16-8.2L14.67 24Z" className="google-tag-manager-official-icon-blue-12" /><path d="M45.8 19.83 28.16 2.19a5.88 5.88 0 0 0-8.32 8.32l17.65 17.64a5.88 5.88 0 0 0 8.32-8.32Z" className="google-tag-manager-official-icon-blue-11" /><circle cx={23.94} cy={41.7} r={5.83} className="google-tag-manager-official-icon-blue-13" transform="rotate(-45 23.935 41.706)" /></svg>;

export function GoogleTagManagerIconLogo({
  title = "Google Tag Manager",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GoogleTagManagerIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GoogleTagManagerIconLogo;
