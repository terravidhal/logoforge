/**
 * Lodash logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/lodash) · Artwork: official-site (MIT).
 * Lodash is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const LodashIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" {...props}><path d="M.4 1.1h1.3V10H7v1H.4V1.2zM11 3.5c-1.3 0-2.6.8-3 2.1-.6 1.5-.4 3.4.8 4.6 1.1 1 2.9 1 4.1.3 1-.4 1.5-1.4 1.6-2.3a5 5 0 0 0-.4-3.1c-.6-1-1.8-1.6-2.9-1.6h-.1zm.2 1c1 0 1.9.8 2 1.8.3 1 .2 2.4-.7 3.2-.9.7-2.2.6-3-.3S8.7 7 9.2 5.9a2 2 0 0 1 2-1.3zM.4 12.4h14.2v1.5H.4z" /></svg>;

export function LodashIconLogo({
  title = "Lodash",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <LodashIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default LodashIconLogo;
