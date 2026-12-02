/**
 * Portainer logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/portainer) · Artwork: official-github (other).
 * Portainer is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PortainerIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 288.58 302.75" {...props}><path d="M205.79 69.73V54.88h23.37V41.52h-80.27L94.07 9.9V0H74.72v9.87L19.84 41.52H0v13.36h74.71v247.87h19.35V54.88H198.1v14.63c-1.2-.02-2.41-.03-3.64-.03h-85.8v233.27h67.15v-73.52h18.73c59.2 0 94.05-18.31 94.05-78.84v-2.06c0-56.38-30.5-76.23-82.79-78.6ZM74.71 41.52H35.85L74.71 19.1zm19.35 0V19.13l38.81 22.39zm133.36 133.73h-51.76v-51.76h22.43V69.51c2.61.03 5.18.1 7.69.21v53.76h21.64v51.76Z" data-name="Layer 1" style={{
    fill: "#f7f6f3"
  }} /></svg>;

export function PortainerIconDarkLogo({
  title = "Portainer",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PortainerIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PortainerIconDarkLogo;
