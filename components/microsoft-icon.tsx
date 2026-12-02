/**
 * Microsoft logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/microsoft) · Artwork: official-site (trademark).
 * Microsoft is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MicrosoftIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21" {...props}><path fill="#f25022" d="M1 1h9v9H1z" /><path fill="#00a4ef" d="M1 11h9v9H1z" /><path fill="#7fba00" d="M11 1h9v9h-9z" /><path fill="#ffb900" d="M11 11h9v9h-9z" /></svg>;

export function MicrosoftIconLogo({
  title = "Microsoft",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MicrosoftIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MicrosoftIconLogo;
