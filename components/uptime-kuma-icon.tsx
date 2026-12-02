/**
 * Uptime Kuma logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/uptime-kuma) · Artwork: official-site (MIT).
 * Uptime Kuma is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const UptimeKumaIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 640 640" {...props}><g transform="translate(320 320)"><linearGradient id="uptime-kuma-official-icon-a-official-icon" x1={259.78} x2={463.85} y1={261.15} y2={456.49} gradientTransform="translate(-319.999 -320)" gradientUnits="userSpaceOnUse"><stop stopColor="#5cdd8b" /><stop offset={1} stopColor="#86e6a9" /></linearGradient><path strokeLinecap="round" d="M170.401-84.36c53.69 122.74 53.69 199.7 0 230.86-80.55 46.74-290.44 60.99-350.86-10.86-40.28-47.9-40.28-121.24 0-220q61.44-101.19 174.63-101.19c75.47 0 134.21 33.73 176.23 101.19z" style={{
      stroke: "#f2f2f2",
      strokeOpacity: 0.51,
      strokeWidth: 200,
      strokeDasharray: "none",
      strokeLinecap: "butt",
      strokeDashoffset: 0,
      strokeLinejoin: "miter",
      strokeMiterlimit: 4,
      fill: "url(#uptime-kuma-official-icon-a-official-icon)",
      fillRule: "nonzero",
      opacity: 1
    }} /></g></svg>;

export function UptimeKumaIconLogo({
  title = "Uptime Kuma",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <UptimeKumaIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default UptimeKumaIconLogo;
