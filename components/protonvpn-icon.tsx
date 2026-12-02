/**
 * Proton VPN logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/protonvpn) · Artwork: official-site (trademark).
 * Proton VPN is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ProtonvpnIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 36 36" {...props}><g clipPath="url(#protonvpn-official-icon-a-official-icon)"><path fill="#fff" d="M0 10C0 4.477 4.477 0 10 0h16c5.523 0 10 4.477 10 10v16c0 5.523-4.477 10-10 10H10C4.477 36 0 31.523 0 26z" /><path fill="url(#protonvpn-official-icon-b-official-icon)" fillRule="evenodd" d="M15.837 26.746c.836 1.503 2.983 1.585 3.932.15l8.852-13.385c.938-1.42.04-3.322-1.66-3.516L9.565 8.015c-1.855-.21-3.176 1.745-2.273 3.367l.07.127 7.763 5.32-.094 8.461z" clipRule="evenodd" /><path fill="url(#protonvpn-official-icon-c-official-icon)" d="m16.335 25.344.786-1.171 5.967-9.014a1.265 1.265 0 0 0-.92-1.953l-14.809-1.7 7.671 13.79a.77.77 0 0 0 1.305.048" /></g><defs><radialGradient id="protonvpn-official-icon-c-official-icon" cx={0} cy={0} r={1} gradientTransform="rotate(93.755 5.747 10.255)scale(22.4617 28.9668)" gradientUnits="userSpaceOnUse"><stop offset={0.403} stopColor="#6d4aff" /><stop offset={0.994} stopColor="#00f0c3" /></radialGradient><linearGradient id="protonvpn-official-icon-b-official-icon" x1={26.894} x2={12.738} y1={26.745} y2={2.333} gradientUnits="userSpaceOnUse"><stop offset={0.066} stopColor="#8effee" /><stop offset={0.45} stopColor="#c9c7ff" /><stop offset={1} stopColor="#7341ff" /></linearGradient><clipPath id="protonvpn-official-icon-a-official-icon"><path fill="#fff" d="M0 0h36v36H0z" /></clipPath></defs></svg>;

export function ProtonvpnIconLogo({
  title = "Proton VPN",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ProtonvpnIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ProtonvpnIconLogo;
