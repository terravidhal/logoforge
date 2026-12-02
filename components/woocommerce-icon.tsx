/**
 * WooCommerce logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/woocommerce) · Artwork: official-github (other).
 * WooCommerce is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const WoocommerceIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 256 256" {...props}><path fill="#873eff" d="M0 0h256v256H0z" /><path fill="#fff" d="M55.674 152.464c5.645 0 10.176-2.722 13.591-8.983l7.597-13.882v11.773c0 6.941 4.6 11.092 11.71 11.092 5.576 0 9.688-2.382 13.661-8.983l17.495-28.853c3.833-6.328 1.115-11.092-7.319-11.092-4.53 0-7.457 1.429-10.106 6.261l-12.058 22.116v-19.666c0-5.853-2.858-8.711-8.155-8.711-4.182 0-7.528 1.769-10.106 6.669l-11.362 21.708v-19.462c0-6.261-2.648-8.915-9.06-8.915H38.457c-4.949 0-7.458 2.246-7.458 6.397s2.649 6.533 7.458 6.533h5.367v24.838c0 7.009 4.81 11.16 11.849 11.16" /><path fill="#fff" fillRule="evenodd" d="M145.311 103.536c-14.288 0-25.231 10.412-25.231 24.498s11.013 24.43 25.231 24.43 25.092-10.412 25.162-24.43c0-14.086-10.943-24.498-25.162-24.498m0 33.889c-5.367 0-9.061-3.947-9.061-9.391s3.694-9.459 9.061-9.459 9.061 4.015 9.061 9.459-3.624 9.391-9.061 9.391m28.712-9.391c0-14.086 10.943-24.498 25.161-24.498s25.162 10.48 25.162 24.498-10.943 24.43-25.162 24.43-25.161-10.344-25.161-24.43m16.17 0c0 5.444 3.555 9.391 8.991 9.391 5.367 0 9.061-3.947 9.061-9.391s-3.694-9.459-9.061-9.459-8.991 4.015-8.991 9.459" clipRule="evenodd" /></svg>;

export function WoocommerceIconLogo({
  title = "WooCommerce",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <WoocommerceIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default WoocommerceIconLogo;
