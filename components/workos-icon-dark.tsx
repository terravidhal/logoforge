/**
 * WorkOS logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/workos) · Artwork: official-site (trademark).
 * WorkOS is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const WorkosIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 240 208" {...props}><path fill="#fff" d="M0 104c0 4.56 1.2 9.12 3.52 13.04l42.08 72.88c4.32 7.44 10.88 13.52 19.04 16.24 16.08 5.36 32.72-1.52 40.64-15.28l10.16-17.6L75.36 104l42.32-73.359 10.16-17.6c3.04-5.28 7.12-9.6 11.92-13.04H74.48c-11.44 0-22 6.08-27.68 15.999L3.52 90.96C1.2 94.88 0 99.44 0 104" /><path fill="#fff" d="M240 104c0-4.56-1.2-9.12-3.52-13.04l-42.64-73.84C185.92 3.44 169.28-3.44 153.2 1.84c-8.16 2.72-14.72 8.8-19.04 16.24l-9.6 16.56L164.64 104l-42.32 73.359-10.16 17.6c-3.04 5.2-7.12 9.6-11.92 13.04h65.28c11.44 0 22-6.08 27.68-16l43.28-74.959c2.32-3.92 3.52-8.48 3.52-13.04" /></svg>;

export function WorkosIconDarkLogo({
  title = "WorkOS",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <WorkosIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default WorkosIconDarkLogo;
