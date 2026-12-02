/**
 * uv logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/uv) · Artwork: official-site (trademark).
 * uv is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const UvIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 41 41" {...props}><path fill="#de5fe9" d="m0 .169.084 20 .068 16a4 4 0 0 0 4.017 3.982l16-.067 10-.042 1.016-.005c2.203-.009 3.983-1.834 3.983-4.037H37v4h3.168L40 0 21.6.078l.077 15.94V26H18.4l.077-9.968L18.4.092z" /></svg>;

export function UvIconLogo({
  title = "uv",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <UvIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default UvIconLogo;
