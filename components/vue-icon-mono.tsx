/**
 * Vue.js logo — Icon · mono (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vue) · Artwork: official-github (other).
 * Vue.js is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VueIconMonoLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 197 170" {...props}><path d="M39.23 0H0l2.945 5.101L98.16 170.02 196.32 0h-39.26l-58.9 102.01L42.176 5.1z" style={{
    fill: "#000"
  }} /><path d="M75.5 0H0l2.94 5.1h75.509L98.16 39.26 117.88 5.1h75.5l2.945-5.1h-81.352L98.16 29.037 81.35 0z" style={{
    fill: "#000"
  }} /></svg>;

export function VueIconMonoLogo({
  title = "Vue.js",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VueIconMonoLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VueIconMonoLogo;
