/**
 * Flutter logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/flutter) · Artwork: official-site (trademark).
 * Flutter is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FlutterIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" data-name="logo vector" viewBox="0 0 300 371.14" {...props}><path d="M186.21 371.14H186l-99.86-99.85 57-57.22L300 371.14z" style={{
    fill: "#fff",
    isolation: "isolate",
    opacity: 0.72
  }} /><path d="M186 171.21 85.93 271.07l57.21 57L300 171.21zm0-171-.21-.21L0 185.57l57.21 57.22L299.79.21z" style={{
    fill: "#fff",
    isolation: "isolate",
    opacity: 0.72
  }} /></svg>;

export function FlutterIconDarkLogo({
  title = "Flutter",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FlutterIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FlutterIconDarkLogo;
