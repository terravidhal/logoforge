/**
 * FastAPI logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/fastapi) · Artwork: official-github (MIT).
 * FastAPI is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FastapiIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6.35 6.35" {...props}><path d="M3.175.534a2.64 2.632 0 0 0-2.64 2.632A2.64 2.632 0 0 0 3.174 5.8a2.64 2.632 0 0 0 2.64-2.633A2.64 2.632 0 0 0 3.176.534m-.182 1.192h1.661L2.986 2.899h1.14l-2.43 1.707.528-1.172.241-.535z" style={{
    fill: "#fff",
    fillOpacity: 0.980392,
    stroke: "none",
    strokeWidth: 0.0112167,
    stopColor: "#000"
  }} /><path d="M0 0h6.35v6.35H0Z" style={{
    fill: "none",
    strokeWidth: 0.264583
  }} /></svg>;

export function FastapiIconDarkLogo({
  title = "FastAPI",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FastapiIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FastapiIconDarkLogo;
