/**
 * Bubble logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/bubble) · Artwork: official-site (trademark).
 * Bubble is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BubbleIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14" {...props}><path fill="#262626" d="M8.44 3.635c-1.259 0-2.499.54-3.446 1.602V0H3.121v8.817a5.183 5.183 0 0 0 10.365 0c0-2.862-2.184-5.182-5.047-5.182m-.137 8.369a3.187 3.187 0 1 1 0-6.373 3.187 3.187 0 0 1 0 6.373" /><path fill="#00f" d="M1.759 11.437a1.282 1.282 0 1 0 0 2.563 1.282 1.282 0 0 0 0-2.563" /></svg>;

export function BubbleIconLogo({
  title = "Bubble",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BubbleIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BubbleIconLogo;
