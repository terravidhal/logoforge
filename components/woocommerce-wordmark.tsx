/**
 * WooCommerce logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/woocommerce) · Artwork: official-site (trademark).
 * WooCommerce is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const WoocommerceWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid" viewBox="0 0 95 26" {...props}><path fill="#873eff" d="M12.083 25.27c2.764 0 4.983-1.365 6.655-4.505l3.72-6.963v5.905c0 3.481 2.253 5.563 5.735 5.563 2.73 0 4.744-1.194 6.69-4.505l8.566-14.472C45.326 3.12 43.995.73 39.865.73c-2.218 0-3.652.717-4.949 3.14l-5.904 11.093V5.099c0-2.935-1.4-4.369-3.994-4.369-2.048 0-3.686.887-4.949 3.345l-5.563 10.888V5.2c0-3.14-1.297-4.471-4.437-4.471H3.652C1.23.73 0 1.856 0 3.938s1.297 3.277 3.652 3.277H6.28v12.458c0 3.515 2.355 5.597 5.802 5.597" /><path fill="#873eff" fillRule="evenodd" d="M55.977.73c-6.997 0-12.355 5.222-12.355 12.287S49.014 25.27 55.977 25.27 68.265 20.048 68.3 13.017C68.299 5.952 62.94.73 55.977.73m0 16.997c-2.628 0-4.437-1.98-4.437-4.71s1.81-4.744 4.437-4.744 4.437 2.014 4.437 4.744-1.775 4.71-4.437 4.71m14.06-4.71C70.037 5.952 75.395.73 82.358.73S94.68 5.986 94.68 13.017 89.32 25.27 82.358 25.27s-12.321-5.187-12.321-12.253m7.918 0c0 2.73 1.741 4.71 4.403 4.71 2.628 0 4.437-1.98 4.437-4.71s-1.809-4.744-4.437-4.744-4.403 2.014-4.403 4.744" clipRule="evenodd" /></svg>;

export function WoocommerceWordmarkLogo({
  title = "WooCommerce",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <WoocommerceWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default WoocommerceWordmarkLogo;
