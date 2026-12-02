/**
 * Remix logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/remix) · Artwork: official-site (trademark).
 * Remix is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RemixIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 464 201" {...props}><g clipPath="url(#remix-official-icon-dark-a-official-icon-dark)"><path fill="#dee2e6" d="m380.685.15-.005.004V.16c53.191 0 89.938 23.871 82.083 53.32l-5.324 19.94c-7.857 29.449-57.34 53.32-110.532 53.32h-5.443l111.731 73.266H273.808l-90.321-69.719a22.4 22.4 0 0 0-12.101-3.549H20.396l14.228-53.325h264.464c9.942 0 19.199-4.464 20.669-9.97h.005c1.469-5.507-5.405-9.972-15.352-9.972H39.944L54.17.15zM145.9 145.142c5.011 0 8.661 4.773 7.363 9.635l-12.064 45.22H.854l14.633-54.855z" /></g><defs><clipPath id="remix-official-icon-dark-a-official-icon-dark"><path fill="#fff" d="M0 0h464v201H0z" /></clipPath></defs></svg>;

export function RemixIconDarkLogo({
  title = "Remix",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RemixIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RemixIconDarkLogo;
