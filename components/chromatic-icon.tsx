/**
 * Chromatic logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/chromatic) · Artwork: official-site (trademark).
 * Chromatic is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ChromaticIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 84" {...props}><g fill="none" fillRule="evenodd"><circle cx={42} cy={42} r={42} fill="#fc521f" /><path fill="#fff" d="m51.9 61.3-6.7-3.8 20-11.6 2.2-1.5c2.7 3.7 3 8.6.6 12.6a11.8 11.8 0 0 1-16.1 4.3m-1.6 2.8c.7.4 1.5.8 2.4 1.1a11.8 11.8 0 0 1-22.5-5V37.1l10.2 5.8v14.6c0 .5.3 1 .8 1.4l9 5.2zm-24-1.2A11.8 11.8 0 0 1 14.7 48c.9-3 2.8-5.6 5.5-7.2l6.7-3.8v23.1c0 .9 0 1.8.2 2.7h-1zm25.9-28.6L42 40l-12.6-7a1.6 1.6 0 0 0-1.6 0l-9 5.2-2.2 1.5A11.7 11.7 0 0 1 16 27a11.8 11.8 0 0 1 16.1-4.3zM42 12c6.5 0 11.8 5.3 11.8 11.8v7.7L33.7 19.9a15 15 0 0 0-2.4-1.1c2-4.1 6-6.8 10.7-6.8m26 15a11.8 11.8 0 0 1-4.3 16.1L43.6 54.7V42.9l12.6-7.2c.5-.3.8-.9.8-1.4V23.8c0-.9 0-1.8-.2-2.6h1c4.2 0 8 2.2 10.2 5.8" /></g></svg>;

export function ChromaticIconLogo({
  title = "Chromatic",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ChromaticIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ChromaticIconLogo;
