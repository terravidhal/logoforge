/**
 * Chargebee logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/chargebee) · Artwork: official-site (trademark).
 * Chargebee is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ChargebeeIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 41 40" {...props}><path fill="#f30" d="m13.897 19.992 26.42-6.29V0H26.616zm-13.103-.23c0 1.645.2 3.23.584 4.752l12.519-4.521L1.27 15.44a20 20 0 0 0-.477 4.306z" /><path fill="#f30" d="m5.454 7.013 8.443 12.98L17.787.184A19.7 19.7 0 0 0 5.47 7.013z" /><path fill="#f30" d="m13.897 19.992 26.42 6.305V40H26.616zm-8.443 12.98 8.443-12.98 3.89 19.808A19.7 19.7 0 0 1 5.47 32.972z" /></svg>;

export function ChargebeeIconLogo({
  title = "Chargebee",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ChargebeeIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ChargebeeIconLogo;
