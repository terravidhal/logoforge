/**
 * BigCommerce logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/bigcommerce) · Artwork: official-site (trademark).
 * BigCommerce is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BigcommerceIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 40 40" {...props}><path fill="#121118" fillRule="evenodd" d="M39.49.088 24.577 14.976h2.432c3.813 0 6.057 2.387 6.057 5.012 0 2.053-1.392 3.567-2.862 4.227a.282.282 0 0 0 .013.525c1.713.674 2.947 2.469 2.947 4.565 0 2.979-1.981 5.338-5.824 5.338H16.773a.3.3 0 0 1-.3-.295V23.064L.103 39.404A.35.35 0 0 0 .35 40h39.383c.148 0 .268-.12.268-.269V.3c0-.267-.32-.4-.51-.212M21.037 30.956h5.222c1.591 0 2.552-.825 2.552-2.24 0-1.238-.9-2.242-2.552-2.242h-5.222c-.166 0-.3.132-.3.296v3.891c0 .163.134.295.3.295m-.3-8.462v-3.538c0-.163.134-.295.3-.295h5.042c1.441 0 2.342.854 2.342 2.064 0 1.267-.9 2.064-2.342 2.064h-5.042a.3.3 0 0 1-.3-.295" clipRule="evenodd" /></svg>;

export function BigcommerceIconLogo({
  title = "BigCommerce",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BigcommerceIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BigcommerceIconLogo;
