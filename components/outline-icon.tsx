/**
 * Outline logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/outline) · Artwork: official-site (trademark).
 * Outline is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OutlineIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" {...props}><path d="M32 57.6v1.56a4 4 0 0 1-5.961 3.487l-24-13.5A4 4 0 0 1 0 45.66V18.339a4 4 0 0 1 2.039-3.486l24-13.5A4 4 0 0 1 32 4.84V6.4l2.85-.855A4 4 0 0 1 40 9.376V11l3.504-.438A4 4 0 0 1 48 14.532v34.937a4 4 0 0 1-4.496 3.969L40 53v1.624a4 4 0 0 1-5.15 3.831zm0-4.176 4 1.2V9.376l-4 1.2zm8-38.393V48.97l4 .5V14.53zM0 44.47V19.53zm4-26.13v27.322l24 13.5V4.839zM8 21l4-2v26l-4-2z" /></svg>;

export function OutlineIconLogo({
  title = "Outline",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OutlineIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OutlineIconLogo;
