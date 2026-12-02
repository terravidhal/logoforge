/**
 * Litecoin logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/litecoin) · Artwork: official-site (trademark).
 * Litecoin is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const LitecoinIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 83 83" {...props}><path fill="color(display-p3 0.000 0.000 0.000)" d="M41.33 0C18.499 0-.01 18.509-.01 41.34s18.509 41.34 41.34 41.34 41.34-18.509 41.34-41.34A41.34 41.34 0 0 0 41.33 0M42 42.7l-4.3 14.51h23a1.18 1.18 0 0 1 1.13 1.51l-2 6.89a1.58 1.58 0 0 1-1.52 1.14H23.18l5.94-20.06-6.57 2L24 44l6.58-2 8.34-28.18a1.57 1.57 0 0 1 1.51-1.15h8.9a1.18 1.18 0 0 1 1.14 1.5l-7 23.83 6.57-2-1.41 4.77z" /></svg>;

export function LitecoinIconLogo({
  title = "Litecoin",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <LitecoinIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default LitecoinIconLogo;
