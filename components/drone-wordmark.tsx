/**
 * Drone logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/drone) · Artwork: official-site (trademark).
 * Drone is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const DroneWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 27 27" {...props}><path fill="#1e375a" d="m5.375 3-.115.114 4.675 4.657c-.66 1.028-1.042 2.29-1.042 3.727 0 3.993 2.943 6.644 6.67 6.644 1.393 0 2.677-.37 3.738-1.043L24 21.78C21.565 24.983 17.696 27 13.34 27 5.974 27 0 21.232 0 13.712 0 9.24 2.113 5.388 5.375 3M8 1.26A13.4 13.4 0 0 1 13.717 0C21.052 0 27 5.764 27 13.28c0 2.067-.45 4.001-1.255 5.72l-4.21-4.209c.658-1.027 1.037-2.29 1.037-3.725 0-3.99-2.93-6.64-6.641-6.64-1.387 0-2.665.37-3.721 1.042zM16 15c-2.235 0-4-1.596-4-4s1.765-4 4-4 4 1.596 4 4-1.765 4-4 4" /></svg>;

export function DroneWordmarkLogo({
  title = "Drone",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <DroneWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default DroneWordmarkLogo;
