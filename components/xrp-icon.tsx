/**
 * XRP logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/xrp) · Artwork: official-site (trademark).
 * XRP is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const XrpIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 211 180" {...props}><path fill="#141414" d="M135.007 43.742c-7.742 7.955-17.581 12.348-29.511 12.348s-21.769-4.393-29.51-12.349L34.125 0H.008l57.77 57.768c12.769 12.768 29.511 20.929 47.726 20.929 18.214 0 34.957-8.161 47.725-20.93L211 0h-34.118l-41.86 43.742zM176.874 180h34.118l-57.77-57.768c-12.769-12.768-29.511-20.929-47.726-20.929-18.214 0-34.957 8.161-47.725 20.929L0 180h34.118l41.86-43.742c7.742-7.955 17.581-12.348 29.511-12.348s21.769 4.393 29.51 12.348L176.859 180z" /></svg>;

export function XrpIconLogo({
  title = "XRP",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <XrpIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default XrpIconLogo;
