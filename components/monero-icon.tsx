/**
 * Monero logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/monero) · Artwork: official-site (trademark).
 * Monero is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MoneroIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4500 4500" {...props}><path fill="#fff" d="M4128.047 2249.809c0 1037.175-840.79 1878.054-1878.063 1878.054-1037.218 0-1878.023-840.879-1878.023-1878.054 0-1037.27 840.805-1878.055 1878.023-1878.055 1037.274 0 1878.063 840.785 1878.063 1878.055" /><path fill="#f26821" d="M2249.984 371.754c-1036.894 0-1879.117 842.055-1877.804 1878.012.261 207.261 33.308 406.632 95.34 593.113h561.886V1262.984l1220.555 1220.582L3470.52 1262.984V2842.88h561.957c62.117-186.48 95.011-385.852 95.37-593.113C4129.658 1212.758 3286.962 372 2249.962 372Zm0 0" /><path fill="#4d4d4d" d="m1969.305 2764.172-532.672-532.7v994.141h-407.254l-384.293.07c329.637 540.801 925.348 902.563 1604.91 902.563 679.543 0 1275.309-361.848 1604.969-902.648l-384.442.015h-407.277v-994.14l-532.695 532.699-280.61 280.61-280.617-280.61Zm0 0" /></svg>;

export function MoneroIconLogo({
  title = "Monero",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MoneroIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MoneroIconLogo;
