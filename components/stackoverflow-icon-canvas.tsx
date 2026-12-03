/**
 * Stack Overflow logo — Icon · canvas (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/stackoverflow) · Artwork: official-site (trademark).
 * Stack Overflow is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const StackoverflowIconCanvasLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 966 500" {...props}><path fill="#ff5e00" d="M0 0h966v500H0z" /><path fill="#201c1d" d="m568.229 239.384.401.209-.106.104-.295-.292a170.8 170.8 0 0 0-22.411 37.805c-.085.209-.169.397-.254.605a168 168 0 0 0-11.701 42.018c-.021.083-.021.187-.021.271a168 168 0 0 0-1.69 23.855c0 6.881.422 13.679 1.225 20.352H365.876v-44.478h145.449c.275-1.835.592-3.629.93-5.443l-140.126-37.075 11.659-42.977 141.858 37.534a266 266 0 0 1 2.007-4.275l-127.305-72.566 22.517-38.514 129.205 73.63a124 124 0 0 1 3.126-3.608L449.331 122.048l31.874-31.466L588.76 196.783l11.364 11.218a173 173 0 0 0-31.895 31.383" /></svg>;

export function StackoverflowIconCanvasLogo({
  title = "Stack Overflow",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <StackoverflowIconCanvasLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default StackoverflowIconCanvasLogo;
