/**
 * VueUse logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vueuse) · Artwork: official-site (MIT).
 * VueUse is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VueuseIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" {...props}><path d="M735.07 67.05v464.53c0 129.83-105.24 235.07-235.07 235.07S264.93 661.41 264.93 531.58V67.05h166.3v464.53a68.77 68.77 0 1 0 137.54 0V67.05Z" style={{
    fill: "#35495e"
  }} /><path d="M901.36 67.05v464.53C901.36 753.25 721.67 933 500 933S98.64 753.25 98.64 531.58V67.05h166.29v464.53c0 129.83 105.25 235.07 235.07 235.07s235.07-105.24 235.07-235.07V67.05Z" style={{
    fill: "#41b883"
  }} /></svg>;

export function VueuseIconLogo({
  title = "VueUse",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VueuseIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VueuseIconLogo;
