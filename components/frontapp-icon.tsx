/**
 * Front logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/frontapp) · Artwork: official-site (trademark).
 * Front is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FrontappIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 130 130" {...props}><path fill="#a857f1" d="M20.024 108.978H49.81V50.062h59.385V20.399h-89.17z" /><path fill="#a857f1" d="M83.506 110.75c14.84 0 26.869-12.03 26.869-26.87 0-14.839-12.03-26.868-26.869-26.868S56.637 69.042 56.637 83.88c0 14.84 12.03 26.87 26.869 26.87" /></svg>;

export function FrontappIconLogo({
  title = "Front",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FrontappIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FrontappIconLogo;
