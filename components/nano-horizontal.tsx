/**
 * Nano logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/nano) · Artwork: official-site (trademark).
 * Nano is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NanoHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1650 302" {...props}><path fill="#fff" d="M224.313 296.943h-23.285l-88.306-134.281-89.626 134.281H0l100.495-152.136L8.944 5.067H32.68l80.42 122.917L195.255 5.066h22.265l-92.532 139.335z" /><path fill="#fff" d="M22.076 135.918h180.915v16.601H22.076zm0 49.802h180.952v16.601H22.076z" /><path fill="#fff" fillOpacity={0.33} fillRule="evenodd" d="M338.073 226.489V85.583h3.033v140.906z" clipRule="evenodd" /><path fill="#fff" d="M690.349 296.944h-23.006L473.907 38.388h-1.787q2.68 47.136 2.681 71.11v187.446h-21.89V5.067h22.783L668.906 268.38h1.34q-2.01-36.573-2.01-69.486V5.067h22.113zm249.955-98.456h-132.68l-45.567 98.456h-25.24L868.156 5.067h14.519l128.655 291.877h-25.683zm-124.415-18.692H932.71L888.26 72.724q-5.585-12.596-13.403-34.946-6.031 19.504-13.178 35.352zm479.341 117.148h-25.88L1078.78 38.388H1077c1.78 31.424 2.68 55.127 2.68 71.11v187.446h-21.89V5.067h22.78l193.21 263.313h1.34q-2.01-36.573-2.01-69.486V5.067h22.12z" /><path fill="#fff" fillRule="evenodd" d="M1650 151.005c0 82.919-67.22 150.138-150.14 150.138s-150.14-67.219-150.14-150.138S1416.94.867 1499.86.867 1650 68.087 1650 151.005m-150.14 129.14c71.32 0 129.14-57.818 129.14-129.14s-57.82-129.14-129.14-129.14-129.14 57.818-129.14 129.14 57.82 129.14 129.14 129.14" clipRule="evenodd" /></svg>;

export function NanoHorizontalLogo({
  title = "Nano",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NanoHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NanoHorizontalLogo;
