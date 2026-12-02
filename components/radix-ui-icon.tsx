/**
 * Radix UI logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/radix-ui) · Artwork: official-site (MIT).
 * Radix UI is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RadixUiIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="#1c2024" viewBox="0 0 35 35" {...props}><path d="M17 35c-6.627 0-12-4.925-12-11s5.373-11 12-11zM5 0h12v12H5z" /><circle cx={24} cy={6} r={6} /></svg>;

export function RadixUiIconLogo({
  title = "Radix UI",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RadixUiIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RadixUiIconLogo;
