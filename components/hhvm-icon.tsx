/**
 * HHVM logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/hhvm) · Artwork: official-github (trademark).
 * HHVM is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const HhvmIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 253.6 253.6" {...props}><path fill="#221f20" d="m63.8 217.2 57.6-58.4H63.8zm60.1-184.4L63.8 91.5v61.2l60.1-60.1z" /><path fill="#eee" d="M128.1 94.7v57.1L186 94.7z" /><path fill="#221f20" d="m128.1 220.2 61.6-61.4V97.6L128.1 159z" /><path fill="#e0a33b" d="M123.9 154.2V98.3l-56 55.8z" /><path fill="#221f20" d="M131.7 90.5h58v-58z" /></svg>;

export function HhvmIconLogo({
  title = "HHVM",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <HhvmIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default HhvmIconLogo;
