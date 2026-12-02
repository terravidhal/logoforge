/**
 * OpenCode logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/opencode) · Artwork: official-site (MIT).
 * OpenCode is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OpencodeIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 240 300" {...props}><path d="M180 240H60V120h120z" /><path d="M180 60H60v180h120zm60 240H0V0h240z" /></svg>;

export function OpencodeIconLogo({
  title = "OpenCode",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OpencodeIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OpencodeIconLogo;
