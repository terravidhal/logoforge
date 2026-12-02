/**
 * Turborepo logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/turborepo) · Artwork: official-site (trademark).
 * Turborepo is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TurborepoIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 99 101" {...props}><path fill="#fff" d="M49.5 18A32.53 32.53 0 0 0 17 50.5 32.53 32.53 0 0 0 49.5 83 32.53 32.53 0 0 0 82 50.5 32.53 32.53 0 0 0 49.5 18m0 49.32a16.82 16.82 0 1 1 0-33.63 16.82 16.82 0 0 1 0 33.63" style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><path fill="url(#turborepo-official-icon-dark-a-official-icon-dark)" d="M24.9 79.45a37 37 0 0 0 21.86 9.26v12.25A48.8 48.8 0 0 1 16.4 88.12zM52.16.04C78.26 1.46 99 23.51 99 50.5s-20.74 49.03-46.84 50.46V88.71c19.45-1.42 34.86-18 34.86-38.2s-15.4-36.8-34.86-38.22zM12.02 53.25c.59 8.5 3.91 16.23 9.07 22.3l-8.5 8.68A51 51 0 0 1 0 53.25z" /><defs><linearGradient id="turborepo-official-icon-dark-a-official-icon-dark" x1={54.098} x2={4.436} y1={7.136} y2={55.815} gradientUnits="userSpaceOnUse"><stop stopColor="#0096ff" style={{
        stopColor: "#0096ff",
        stopColor: "color(display-p3 0 .5864 1)",
        stopOpacity: 1
      }} /><stop offset={1} stopColor="#ff1e56" style={{
        stopColor: "#ff1e56",
        stopColor: "color(display-p3 1 .1176 .3373)",
        stopOpacity: 1
      }} /></linearGradient></defs></svg>;

export function TurborepoIconDarkLogo({
  title = "Turborepo",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TurborepoIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TurborepoIconDarkLogo;
