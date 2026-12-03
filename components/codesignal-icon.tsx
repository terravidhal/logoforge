/**
 * CodeSignal logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/codesignal) · Artwork: official-site (trademark).
 * CodeSignal is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CodesignalIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 200 180" {...props}><path fill="#1062fb" d="m200 0-91.572 13.14L100 36.78l-8.427-23.64L0 0l30.608 85.417 37.591 5.394L100 180l31.801-89.189 37.591-5.394zm-30.206 36.755-37.679 5.406-6.079 17.051 37.641-5.394-6.116 17.088-37.604 5.394L100 132.256 80.043 76.3l-37.617-5.394-6.116-17.088 37.641 5.394-6.079-17.05-37.679-5.407-6.116-17.089 55.64 7.985L100 84.524l20.284-56.873 55.639-7.985-6.116 17.089z" /></svg>;

export function CodesignalIconLogo({
  title = "CodeSignal",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CodesignalIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CodesignalIconLogo;
