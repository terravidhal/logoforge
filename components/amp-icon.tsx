/**
 * AMP logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/amp) · Artwork: official-site (trademark).
 * AMP is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AmpIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" {...props}><g fill="none" fillRule="evenodd"><path fill="#fff" d="M4.219 45c0 22.523 18.258 40.781 40.781 40.781 22.524 0 40.781-18.258 40.781-40.781S67.524 4.219 45 4.219 4.219 22.477 4.219 45" /><path fill="#005af0" d="M41.553 72.294h-3.42l3.38-20.47-10.47.015-.147.002a1.71 1.71 0 0 1-1.707-1.707c0-.405.377-1.09.377-1.09l18.815-31.379 3.478.014-3.466 20.502 10.525-.012.167-.003c.943 0 1.706.764 1.706 1.708 0 .382-.148.718-.362 1.003zM0 45c0 24.853 20.148 45 45 45 24.854 0 45-20.147 45-45S69.854 0 45 0C20.148 0 0 20.147 0 45" /></g></svg>;

export function AmpIconLogo({
  title = "AMP",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AmpIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AmpIconLogo;
