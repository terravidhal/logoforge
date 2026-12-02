/**
 * HeroUI logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/heroui) · Artwork: official-github (Apache-2.0).
 * HeroUI is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const HerouiIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 144 144" {...props}><path fill="#18181b" d="M20 35.912v43.025a5.89 5.89 0 0 0 2.769 4.998l29.374 18.344c3.915 2.444 8.985-.376 8.985-4.999V61.114a5.89 5.89 0 0 1 2.882-5.067L81.928 45.41v92.69c0 4.607 5.04 7.43 8.955 5.017l30.319-18.686a5.89 5.89 0 0 0 2.798-5.017v-89.01c0-4.585-4.996-7.411-8.912-5.044l-33.16 20.05V5.899c0-4.572-4.971-7.4-8.889-5.058L22.865 30.854A5.89 5.89 0 0 0 20 35.912" /></svg>;

export function HerouiIconDarkLogo({
  title = "HeroUI",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <HerouiIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default HerouiIconDarkLogo;
