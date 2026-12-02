/**
 * Cartesia logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/cartesia) · Artwork: official-site (trademark).
 * Cartesia is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CartesiaIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 90 83" {...props}><path fill="#fefefe" d="M89.126 28.635v22.617H77.918l-1.47-2.036-3.526-4.88-2.401-3.323-4.105-5.68 1.242 5.68 1.793 8.203.445 2.036 1.349 6.167 1.676 7.673.117.53 1.792 8.202 1.794 8.203H51.315l-1.793-8.203-.908-4.155-.885-4.046-1.794-8.204-1.348-6.167-1.348 6.167-1.793 8.204-.934 4.27-.859 3.931-1.794 8.203H12.502l1.794-8.203 1.743-7.98.165-.122.135-.1 7.968-5.9 3.11-2.303 4.993-3.698 3.334-2.469H0V28.635h24.173l.134-.61.747-3.417 1.793-8.203 1.794-8.203L30.433 0h28.26l1.792 8.202.376 1.717-4.145 3.069-4.615 3.417-3.487 2.583-7.59 5.62-.512.379-4.925 3.648z" /></svg>;

export function CartesiaIconDarkLogo({
  title = "Cartesia",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CartesiaIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CartesiaIconDarkLogo;
