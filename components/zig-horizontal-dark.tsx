/**
 * Zig logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/zig) · Artwork: official-github (MIT).
 * Zig is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ZigHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 140" {...props}><g fill="#f7a41d"><path d="M46 22 28 44l-9-14z" /><path d="M46 22 33 33l-5 11h-6v51h9l-11 5-8 17H0V22z" shapeRendering="crispEdges" /><path d="m31 95-19 22-8-11zm25-73 6 14-25 8z" /><path d="M56 22h55v22H37l19-12z" shapeRendering="crispEdges" /><path d="m116 95-19 22-7-13z" /><path d="m116 95-16 9-3 13H42V95z" shapeRendering="crispEdges" /><path d="M150 0 52 117 3 140l98-118zm-9 22-1 18-18 5z" /><path d="M153 22v95h-47l14-12 5-10h6V45h-9l10-9 9-14z" shapeRendering="crispEdges" /><path d="m125 95 5 15-24 7z" /></g><g fill="#fff"><path d="M260 22v15l-31 3h-52V22z" shapeRendering="crispEdges" /><path d="m260 37-53 62v4h-31l53-63v-3z" /><path d="M261 99v18h-85v-14l30-4zm11-77h22v95h-22zm122 45v39h-18V81l-16-11-14-3z" shapeRendering="crispEdges" /><path d="m360 68 16 13-30-14z" /><path d="M394 106c-10.2 7.3-24 12-37.7 12-29 0-51.1-20.8-51.1-48.3 0-27.3 22.5-48.1 52-48.1 14.3 0 29.2 5.5 38.9 14l-13 15c-7.1-6.3-16.8-10-25.9-10-17 0-30.2 12.9-30.2 29.5 0 16.8 13.3 29.6 30.3 29.6 5.7 0 12.8-2.3 19-5.5z" /></g></svg>;

export function ZigHorizontalDarkLogo({
  title = "Zig",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ZigHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ZigHorizontalDarkLogo;
