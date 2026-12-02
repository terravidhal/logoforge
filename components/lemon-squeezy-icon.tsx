/**
 * Lemon Squeezy logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/lemon-squeezy) · Artwork: official-site (trademark).
 * Lemon Squeezy is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const LemonSqueezyIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 21 28" {...props}><path fill="#ffc233" fillRule="evenodd" d="m6.929 17.186 7.511 3.472a3.85 3.85 0 0 1 1.943 1.983c.898 2.099-.33 4.246-2.255 5.018-1.926.772-3.979.275-4.912-1.908l-3.27-7.664c-.253-.594.384-1.178.983-.901m.451-2.248 7.753-2.931c2.577-.974 5.392.869 5.354 3.547l-.003.105c-.055 2.608-2.792 4.36-5.312 3.438l-7.786-2.85a.694.694 0 0 1-.007-1.31m-.434-1.015 7.622-3.238C17.1 9.607 17.743 6.377 15.76 4.51l-.078-.073c-1.945-1.805-5.16-1.17-6.267 1.208l-3.42 7.347c-.274.585.343 1.189.951.93m-1.963-1.279 2.772-7.599a3.68 3.68 0 0 0-.076-2.732C6.78.214 4.344-.464 2.42.31.493 1.083-.595 2.84.34 5.023l3.29 7.656c.255.593 1.132.57 1.352-.036" clipRule="evenodd" /></svg>;

export function LemonSqueezyIconLogo({
  title = "Lemon Squeezy",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <LemonSqueezyIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default LemonSqueezyIconLogo;
