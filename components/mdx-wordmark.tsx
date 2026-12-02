/**
 * MDX logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/mdx) · Artwork: official-github (MIT).
 * MDX is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MdxWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 138 57" {...props}><style>{"@media (prefers-color-scheme:dark){rect{fill:#fcb32c}}"}</style><rect width={136.5} height={55.5} x={0.75} y={0.75} rx={4.5} style={{
    fill: "#1b1f24"
  }} /><path fill="none" strokeWidth={6} d="M16.5 44V19l13.75 13.75 14-14v25M70.5 40V10.75M57 27.25l13.5 13.5L84 27.25m38.5 13.99L93.25 12m.25 29.25L122.75 12" style={{
    stroke: "#fff"
  }} /></svg>;

export function MdxWordmarkLogo({
  title = "MDX",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MdxWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MdxWordmarkLogo;
