/**
 * PlanetScale logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/planetscale) · Artwork: official-site (trademark).
 * PlanetScale is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PlanetscaleIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 454 454" {...props}><path fill="#000" d="M0 227C0 101.631 101.631 0 227 0c92.178 0 171.524 54.942 207.076 133.865L133.865 434.076A226.7 226.7 0 0 1 97.268 413.3l186.3-186.3H227L66.487 387.513C25.407 346.434 0 289.684 0 227m454 .078L227.078 454c125.307-.042 226.88-101.615 226.922-226.922" /></svg>;

export function PlanetscaleIconLogo({
  title = "PlanetScale",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PlanetscaleIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PlanetscaleIconLogo;
