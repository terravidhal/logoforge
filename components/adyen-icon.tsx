/**
 * Adyen logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/adyen) · Artwork: official-site (trademark).
 * Adyen is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AdyenIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 512" {...props}><path fill="#00d16a" d="M0 0h426.667C473.813 0 512 38.187 512 85.333V512H85.333C38.187 512 0 473.813 0 426.667V213.333h213.333V384h85.334V128H0z" /></svg>;

export function AdyenIconLogo({
  title = "Adyen",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AdyenIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AdyenIconLogo;
