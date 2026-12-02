/**
 * Zig logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/zig) · Artwork: official-github (MIT).
 * Zig is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ZigIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 153 140" {...props}><g fill="#f7a41d"><path d="M46 22 28 44l-9-14z" /><path d="M46 22 33 33l-5 11h-6v51h9l-11 5-8 17H0V22z" shapeRendering="crispEdges" /><path d="m31 95-19 22-8-11zm25-73 6 14-25 8z" /><path d="M56 22h55v22H37l19-12z" shapeRendering="crispEdges" /><path d="m116 95-19 22-7-13z" /><path d="m116 95-16 9-3 13H42V95z" shapeRendering="crispEdges" /><path d="M150 0 52 117 3 140l98-118zm-9 22-1 18-18 5z" /><path d="M153 22v95h-47l14-12 5-10h6V45h-9l10-9 9-14z" shapeRendering="crispEdges" /><path d="m125 95 5 15-24 7z" /></g></svg>;

export function ZigIconLogo({
  title = "Zig",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ZigIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ZigIconLogo;
