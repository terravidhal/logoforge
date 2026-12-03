/**
 * Hashnode logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/hashnode) · Artwork: official-site (trademark).
 * Hashnode is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const HashnodeIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="-4.875 -4.875 48.75 48.75" {...props}><circle cx={19.5} cy={19.5} r={24.375} fill="#fff" /><path fill="#2962ff" fillRule="evenodd" d="M2.68 13.032c-3.573 3.505-3.573 9.363 0 12.936L13.032 36.32c3.505 3.573 9.363 3.573 12.936 0L36.32 25.968c3.573-3.573 3.573-9.431 0-12.936L25.968 2.68c-3.573-3.573-9.431-3.573-12.936 0zm12.211 1.935c2.507-2.521 6.582-2.544 9.104-.038s2.544 6.582.038 9.104-6.582 2.544-9.104.038-2.544-6.582-.038-9.104" /></svg>;

export function HashnodeIconLogo({
  title = "Hashnode",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <HashnodeIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default HashnodeIconLogo;
