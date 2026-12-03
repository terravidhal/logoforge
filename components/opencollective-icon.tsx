/**
 * Open Collective logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/opencollective) · Artwork: official-site (trademark).
 * Open Collective is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OpencollectiveIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32" {...props}><path fill="#8fc7ff" fillRule="evenodd" d="M29.153 6.888A15.93 15.93 0 0 1 32 16c0 3.387-1.052 6.527-2.847 9.113l-4.144-4.145A10.24 10.24 0 0 0 26.286 16c0-1.801-.463-3.495-1.277-4.967z" clipRule="evenodd" /><path fill="#297eff" fillRule="evenodd" d="M25.113 2.847 20.968 6.99A10.24 10.24 0 0 0 16 5.714C10.32 5.714 5.714 10.32 5.714 16S10.32 26.286 16 26.286c1.802 0 3.495-.463 4.968-1.277l4.145 4.144A15.93 15.93 0 0 1 16 32C7.164 32 0 24.837 0 16S7.164 0 16 0a15.93 15.93 0 0 1 9.113 2.847" clipRule="evenodd" /></svg>;

export function OpencollectiveIconLogo({
  title = "Open Collective",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OpencollectiveIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OpencollectiveIconLogo;
