/**
 * Milanote logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/milanote) · Artwork: official-site (trademark).
 * Milanote is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MilanoteIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" {...props}><path fill="#fff" fillRule="evenodd" d="M110 20c49.706 0 90 40.294 90 90s-40.294 90-90 90-90-40.294-90-90 40.294-90 90-90m40 55.01c0-4.455-5.386-6.685-8.536-3.536L110 102.934l-31.464-31.46C75.386 68.324 70 70.555 70 75.01V145a5 5 0 0 0 5 5h70a5 5 0 0 0 5-5Zm-40 42.065 22.929 22.926H87.07zm30-29.996v45.852l-22.929-22.926zm-60 0 22.929 22.926L80 132.931z" /></svg>;

export function MilanoteIconDarkLogo({
  title = "Milanote",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MilanoteIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MilanoteIconDarkLogo;
