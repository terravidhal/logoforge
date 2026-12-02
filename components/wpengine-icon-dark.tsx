/**
 * WP Engine logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/wpengine) · Artwork: official-site (trademark).
 * WP Engine is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const WpengineIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 336 336" {...props}><path fill="#fff" d="M197 272c1.66 0 3-1.34 3-3v-42.51c0-1.59-.63-3.12-1.76-4.24l-12.49-12.49a6 6 0 0 0-4.24-1.76h-27.03c-1.59 0-3.12.63-4.24 1.76l-12.49 12.49a6 6 0 0 0-1.76 4.24V269c0 1.66 1.34 3 3 3zm25.24-134.24-12.49 12.49a6 6 0 0 0-1.76 4.24v27.03c0 1.59.63 3.12 1.76 4.24l12.49 12.49a6 6 0 0 0 4.24 1.76h42.51c1.66 0 3-1.34 3-3v-58c0-1.66-1.34-3-3-3h-42.51c-1.59 0-3.12.63-4.24 1.76zM139 64c-1.66 0-3 1.34-3 3v42.51c0 1.59.63 3.12 1.76 4.24l12.49 12.49a6 6 0 0 0 4.24 1.76h27.03c1.59 0 3.12-.63 4.24-1.76l12.49-12.49a6 6 0 0 0 1.76-4.24V67c0-1.66-1.34-3-3-3zm130 144h-42.51c-1.59 0-3.12.63-4.24 1.76l-12.49 12.49a6 6 0 0 0-1.76 4.24V269c0 1.66 1.34 3 3 3h58c1.66 0 3-1.34 3-3v-58c0-1.66-1.34-3-3-3M125 64H82.49c-1.6 0-3.12.63-4.25 1.76L65.76 78.24A6 6 0 0 0 64 82.49V125c0 1.66 1.34 3 3 3h42.51c1.59 0 3.12-.63 4.24-1.76l12.49-12.49a6 6 0 0 0 1.76-4.24V67c0-1.66-1.34-3-3-3m83 3v42.51c0 1.59.63 3.12 1.76 4.24l12.49 12.49a6 6 0 0 0 4.24 1.76H269c1.66 0 3-1.34 3-3V67c0-1.66-1.34-3-3-3h-58c-1.66 0-3 1.34-3 3m-40 117c-8.84 0-16-7.16-16-16s7.17-16 16-16 16 7.16 16 16-7.17 16-16 16M64 211v58c0 1.66 1.34 3 3 3h58c1.66 0 3-1.34 3-3v-42.51c0-1.59-.63-3.12-1.76-4.24l-12.49-12.49a6 6 0 0 0-4.24-1.76H67c-1.66 0-3 1.34-3 3m62.24-60.76-12.49-12.49a6 6 0 0 0-4.24-1.76H67c-1.66.01-3 1.35-3 3.01v58c0 1.66 1.34 3 3 3h43.2c1.59 0 3.12-.63 4.24-1.76l11.8-11.79a6 6 0 0 0 1.76-4.24v-27.72c0-1.59-.63-3.12-1.76-4.24z" /></svg>;

export function WpengineIconDarkLogo({
  title = "WP Engine",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <WpengineIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default WpengineIconDarkLogo;
