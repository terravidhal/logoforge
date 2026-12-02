/**
 * Flowable logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/flowable) · Artwork: official-site (trademark).
 * Flowable is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FlowableIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 116 119" {...props}><path fill="#fff" d="m12.266 119 24.02-24.025h3.785c6.316 0 11.435-5.12 11.435-11.435v-3.788l30.891-30.898V86.4a8.58 8.58 0 0 0 8.574 8.575 8.584 8.584 0 0 0 8.582-8.582v-57.13a8.57 8.57 0 0 0-2.426-7.295 8.54 8.54 0 0 0-5.337-2.484 9 9 0 0 0-.82-.038H32.636a8.584 8.584 0 0 0 0 17.167h37.73L39.472 67.509h-3.977c-6.316 0-11.435 5.12-11.435 11.437v3.977L0 106.992c4.606-13.99 4.606-15.285 4.606-20.601V28.028C4.606 12.55 17.156 0 32.635 0H90.97C106.452 0 119 12.55 119 28.028v58.363c0 15.48-12.548 28.028-28.03 28.028H32.636c-5.006.009-6.243.009-20.369 4.581" /></svg>;

export function FlowableIconDarkLogo({
  title = "Flowable",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FlowableIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FlowableIconDarkLogo;
