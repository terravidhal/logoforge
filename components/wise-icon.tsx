/**
 * Wise logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/wise) · Artwork: official-site (trademark).
 * Wise is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const WiseIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 40 40" {...props}><rect width={40} height={40} fill="#163300" rx={20} /><path fill="#9fe870" d="M13.947 16.328 8 23.308h10.619l1.193-3.291h-4.55l2.78-3.229.01-.085-1.809-3.125h8.134L18.072 31h4.315L30 10H10.331z" /></svg>;

export function WiseIconLogo({
  title = "Wise",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <WiseIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default WiseIconLogo;
