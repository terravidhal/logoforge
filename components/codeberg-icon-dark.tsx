/**
 * Codeberg logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/codeberg) · Artwork: official-site (CC0-1.0).
 * Codeberg is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CodebergIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 4.233 4.233" {...props}><defs><linearGradient xlinkHref="#codeberg-official-icon-dark-a-official-icon-dark" id="codeberg-official-icon-dark-b-official-icon-dark" x1={42519.285} x2={42575.336} y1={-7078.789} y2={-6966.931} gradientUnits="userSpaceOnUse" /><linearGradient id="codeberg-official-icon-dark-a-official-icon-dark"><stop offset={0} style={{
        stopColor: "#fff",
        stopOpacity: 0
      }} /><stop offset={0.495} style={{
        stopColor: "#fff",
        stopOpacity: 0.30000001
      }} /><stop offset={1} style={{
        stopColor: "#fff",
        stopOpacity: 0.30000001
      }} /></linearGradient></defs><path d="M42519.285-7078.79a.76.568 0 0 0-.738.675l33.586 125.888a87.2 87.2 0 0 0 39.381-33.763l-71.565-92.52a.76.568 0 0 0-.664-.28" style={{
    fontVariationSettings: "normal",
    opacity: 1,
    vectorEffect: "none",
    fill: "url(#codeberg-official-icon-dark-b-official-icon-dark)",
    fillOpacity: 1,
    stroke: "none",
    strokeWidth: 3.67846,
    strokeLinecap: "butt",
    strokeLinejoin: "miter",
    strokeMiterlimit: 2,
    strokeDasharray: "none",
    strokeDashoffset: 0,
    strokeOpacity: 1,
    paintOrder: "stroke markers fill",
    stopColor: "#000",
    stopOpacity: 1
  }} transform="translate(-1030.156 172.97)scale(.02428)" /><path d="M11249.461-1883.696c-12.74 0-23.067 10.327-23.067 23.067 0 4.334 1.22 8.58 3.522 12.251l19.232-24.863c.138-.18.486-.18.624 0l19.233 24.864a23.07 23.07 0 0 0 3.523-12.252c0-12.74-10.327-23.067-23.067-23.067" style={{
    opacity: 1,
    fill: "#fff",
    fillOpacity: 1,
    strokeWidth: 17.0055,
    paintOrder: "markers fill stroke",
    stopColor: "#000"
  }} transform="translate(-1030.156 172.97)scale(.09176)" /></svg>;

export function CodebergIconDarkLogo({
  title = "Codeberg",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CodebergIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CodebergIconDarkLogo;
