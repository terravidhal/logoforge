/**
 * Karma logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/karma) · Artwork: official-github (trademark).
 * Karma is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KarmaIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 859.375 200.387" {...props}><defs><clipPath id="karma-official-icon-a-official-icon"><path d="M0 0h6874.96v1603H0z" /></clipPath></defs><g clipPath="url(#karma-official-icon-a-official-icon)" transform="matrix(.13 0 0 -.13 0 200.387)"><path d="m2701.79 1232.36-161.58-583.18h403.14l-161.53 583.18zm-381.6-963.239 292.35 1064.819h258.49l292.41-1064.819h-116.98l-76.94 273.93h-455.47l-76.93-273.93zm1591.04 512.441c144.68 0 216.99 74.61 216.99 223.828 0 149.32-72.88 223.94-218.5 223.94h-275.47V781.562zm-276.98-104.707V269.121H3515.8V1333.94h393.92c112.84 0 197.72-26.15 254.65-78.46 56.92-52.32 85.4-133.92 85.4-244.72 0-164.112-65.13-267.205-195.45-309.276l204.67-432.363h-130.77l-192.35 407.734zm1014.12-407.734V1333.94h213.9l301.56-900.17 301.62 900.17h213.9V269.121h-118.51v938.619h-21.54l-309.28-900.181h-132.35l-309.32 900.181h-21.55V269.121zm1764.94 963.239-161.56-583.18h403.13l-161.52 583.18zm-381.6-963.239 292.35 1064.819h258.49l292.41-1064.819h-116.98l-76.94 273.93h-455.46l-76.95-273.93z" style={{
      fill: "#8b8c8d",
      fillOpacity: 1,
      fillRule: "nonzero",
      stroke: "none"
    }} /><path d="M1247.1 497.781 1580.77 0h506.04l-592.23 875.016zM240.547 221.488l234.375 220.793L849.641 0 609.094 887.191 387.129 556.289z" style={{
      fill: "#429f87",
      fillOpacity: 1,
      fillRule: "nonzero",
      stroke: "none"
    }} /><path d="m240.547 221.488 368.547 665.703-234.321-220.894L0 1108.59zM2038.56 1603.08h-506.04l-309.93-457.92v457.92H758.406v-474.93L1005.9 216.012 1063.58 0h159.01v400.781z" style={{
      fill: "#56c5a8",
      fillOpacity: 1,
      fillRule: "nonzero",
      stroke: "none"
    }} /></g></svg>;

export function KarmaIconLogo({
  title = "Karma",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KarmaIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KarmaIconLogo;
