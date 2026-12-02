/**
 * v0 logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/v0) · Artwork: official-site (trademark).
 * v0 is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const V0IconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 180 180" {...props}><style>{"@media (prefers-color-scheme:light){.v0-official-icon-background{fill:#000}.v0-official-icon-foreground{fill:#fff}}@media (prefers-color-scheme:dark){.v0-official-icon-background{fill:#fff}.v0-official-icon-foreground{fill:#000}}"}</style><g clipPath="url(#v0-official-icon-clip0_7960_43945-official-icon)"><rect width={180} height={180} className="v0-official-icon-background" rx={37} /><path d="M101.141 53h35.491c14.391 0 26.057 11.666 26.057 26.057v33.847h-14.577V79.057q0-.52-.04-1.032l-35.491 34.873q.18.006.36.006h35.171v13.768h-35.171c-14.39 0-26.377-11.781-26.377-26.172V66.743h14.577V100.5q0 .976.148 1.922l36.271-35.64a11 11 0 0 0-.928-.039h-35.491zm-35.848 71.136L14 66.737h20.636l30.113 33.699V66.737h15.388v51.733c0 7.808-9.642 11.488-14.844 5.666" className="v0-official-icon-foreground" style={{
      transform: "scale(95%)",
      transformOrigin: "center"
    }} /></g><defs><clipPath id="v0-official-icon-clip0_7960_43945-official-icon"><path fill="#fff" d="M0 0h180v180H0z" /></clipPath></defs></svg>;

export function V0IconLogo({
  title = "v0",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <V0IconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default V0IconLogo;
