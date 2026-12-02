/**
 * HTML5 logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/html5) · Artwork: official-site (other).
 * HTML5 is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const Html5IconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" {...props}><path fill="#e34f26" d="M71 460 30 0h451l-41 460-185 52" /><path fill="#ef652a" d="m256 472 149-41 35-394H256" /><path fill="#ebebeb" d="M256 208h-75l-5-58h80V94H114l1 15 14 156h127zm0 147h-1l-63-17-4-45h-56l7 89 116 32h1z" /><path fill="#fff" d="M255 208v57h70l-7 73-63 17v59l116-32 1-10 13-149 2-15h-16zm0-114v56h137l1-12 3-29 1-15z" /></svg>;

export function Html5IconLogo({
  title = "HTML5",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <Html5IconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default Html5IconLogo;
