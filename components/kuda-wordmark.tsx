/**
 * Kuda logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/kuda) · Artwork: official-site (trademark).
 * Kuda is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KudaWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1354.1 428.3" {...props}><path d="m1277 367.1-31.2-301.9h-235.5l-28.8 301.9h126.9l5.1-53.4h31.6l4.9 53.4zm-163.6-122.3 6.9-81.9h17.8l6.9 81.9zM914.2 65.2c31.8 0 57.6 25.8 57.6 57.6v186.8c0 31.8-25.8 57.5-57.6 57.5H687.5V65.2zM816 158.5v114.4h18.5c4.8 0 8.7-3.9 8.7-8.7v-97c0-4.8-3.9-8.7-8.7-8.7zM77.1 65.2h128.4v97.5c15.1 0 27.3-12.2 27.3-27.3V65.3h133.3l-50.8 98.3h17c15.9 0 28.8 12.9 28.8 28.8v174.8H232.5V253.4c0-4.8-3.9-8.7-8.7-8.7h-18.4v122.5H77.1zm433.7.2v198.9c0 4.8 3.9 8.7 8.7 8.7h10c4.8 0 8.7-3.9 8.7-8.7V65.4h128.5v244.2c0 31.8-25.8 57.6-57.6 57.6H440c-31.8 0-57.6-25.8-57.6-57.6V65.3h128.5-.1Z" style={{
    fill: "#40196d"
  }} /></svg>;

export function KudaWordmarkLogo({
  title = "Kuda",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KudaWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KudaWordmarkLogo;
