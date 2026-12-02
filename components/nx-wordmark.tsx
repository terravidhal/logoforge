/**
 * Nx logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/nx) · Artwork: official-github (trademark).
 * Nx is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NxWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 582 314" {...props}><path fill="#0c0c0d" d="M303.126 0h69.009c5.455 0 9.539 5 8.45 10.346L330.576 255.65c-6.897 33.831-36.652 58.132-71.178 58.132-28.723 0-54.748-16.924-66.398-43.178L139.152 149.26c-3.372-7.599-14.486-6.496-16.298 1.618L87.98 307.039a8.624 8.624 0 0 1-8.416 6.744H10.553c-5.453 0-9.537-4.998-8.45-10.341L51.94 58.262C58.83 24.36 88.642 0 123.237 0c28.762 0 54.824 16.944 66.495 43.23l53.963 121.536c3.376 7.603 14.497 6.49 16.299-1.63L294.707 6.755A8.62 8.62 0 0 1 303.126 0m149.657 156.792H410.33c-7.245 0-11.261-8.394-6.713-14.035l47.115-58.446a8.625 8.625 0 0 0 .036-10.778L403.426 13.99C398.933 8.34 402.957 0 410.175 0h40.9a8.63 8.63 0 0 1 6.726 3.226l22.37 27.88c3.447 4.295 9.983 4.303 13.439.015l22.499-27.91A8.62 8.62 0 0 1 522.823 0h40.911c7.219 0 11.242 8.34 6.75 13.99l-47.342 59.543a8.62 8.62 0 0 0 .036 10.778l47.115 58.446c4.547 5.641.532 14.035-6.714 14.035h-42.452a8.62 8.62 0 0 1-6.75-3.257l-20.673-26c-3.452-4.342-10.047-4.342-13.499 0l-20.673 26a8.62 8.62 0 0 1-6.749 3.257" /></svg>;

export function NxWordmarkLogo({
  title = "Nx",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NxWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NxWordmarkLogo;
