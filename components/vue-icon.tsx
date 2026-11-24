/**
 * Vue.js logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vue) · Artwork: official-github (other).
 * Vue.js is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VueIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 196.32 170.02" {...props}><path fill="#42b883" d="M120.83 0 98.16 39.26 75.49 0H0l98.16 170.02L196.32 0z" /><path fill="#35495e" d="M120.83 0 98.16 39.26 75.49 0H39.26l58.9 102.01L157.06 0z" /></svg>;

export function VueIconLogo({
  title = "Vue.js",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VueIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VueIconLogo;
