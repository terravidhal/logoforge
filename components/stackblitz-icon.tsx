/**
 * StackBlitz logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/stackblitz) · Artwork: official-site (trademark).
 * StackBlitz is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const StackblitzIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" {...props}><rect width={16} height={16} fill="#1389fd" rx={2} /><path fill="#fff" d="M7.398 9.091h-3.58L10.364 2 8.602 6.909h3.58L5.636 14z" /></svg>;

export function StackblitzIconLogo({
  title = "StackBlitz",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <StackblitzIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default StackblitzIconLogo;
