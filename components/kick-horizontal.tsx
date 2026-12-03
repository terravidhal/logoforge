/**
 * Kick logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/kick) · Artwork: official-site (trademark).
 * Kick is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KickHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 24" {...props}><path fill="#53fc18" fillRule="evenodd" d="M0 .028h7.7v5.32h2.561v-2.66h2.562V.028h7.7v7.996H17.96v2.66h-2.562v2.66h2.562v2.66h2.562V24h-7.699v-2.66h-2.562v-2.66H7.7V24H0zm51.364 0h7.7v5.32h2.561v-2.66h2.562V.028h7.7v7.996h-2.563v2.66h-2.562v2.66h2.563v2.66h2.561V24h-7.699v-2.66h-2.562v-2.66h-2.562V24h-7.699zm-28.251 0h7.699V24h-7.7V.028Zm12.837 0v2.66h-2.562v18.638h2.562v2.66h12.838V15.99h-7.7V7.994h7.7V0H35.95z" clipRule="evenodd" /></svg>;

export function KickHorizontalLogo({
  title = "Kick",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KickHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KickHorizontalLogo;
