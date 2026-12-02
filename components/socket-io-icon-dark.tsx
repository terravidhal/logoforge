/**
 * Socket.io logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/socket-io) · Artwork: official-site (MIT).
 * Socket.io is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SocketIoIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin meet" viewBox="0 0 256 256" {...props}><circle cx={128} cy={128} r={114} fill="none" stroke="#fff" strokeWidth={20} /><path fill="#fff" d="M97.637 121.69c27.327-22.326 54.058-45.426 81.98-67.097-14.646 22.505-29.708 44.711-44.354 67.215-12.562.06-25.123.06-37.626-.119zm23.1 12.442c12.621 0 25.183 0 37.745.179-27.505 22.206-54.117 45.484-82.099 67.096 14.646-22.505 29.708-44.77 44.354-67.275" /></svg>;

export function SocketIoIconDarkLogo({
  title = "Socket.io",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SocketIoIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SocketIoIconDarkLogo;
