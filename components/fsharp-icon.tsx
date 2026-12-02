/**
 * F# logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/fsharp) · Artwork: official-github (CC0-1.0).
 * F# is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FsharpIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 72 72" {...props}><path fill="url(#fsharp-official-icon-a-official-icon)" d="M8 24.452v23.094c0 2.858 1.524 5.5 4 6.928l20 11.548a8 8 0 0 0 8 0l20-11.548a8 8 0 0 0 4-6.928V24.452c0-2.858-1.524-5.5-4-6.928L40 5.978a8 8 0 0 0-8 0L12 17.524a8 8 0 0 0-4 6.928" /><path fill="#fff" d="M30.418 26.584a1.99 1.99 0 0 1 .434 2.18A2 2 0 0 1 29 29.998h-6v4h4c.53 0 1.04.21 1.414.586s.586.884.586 1.414-.21 1.04-.586 1.414a2 2 0 0 1-1.414.586h-4v6c0 .53-.21 1.04-.586 1.414a2 2 0 0 1-1.414.586c-.53 0-1.04-.21-1.414-.586A2 2 0 0 1 19 43.998v-16a2 2 0 0 1 2-2h8a2 2 0 0 1 1.416.584zM54 40a2 2 0 0 1-2 2h-2v2c0 .53-.21 1.04-.586 1.414A2 2 0 0 1 48 46c-.53 0-1.04-.21-1.414-.586A2 2 0 0 1 46 44v-2h-4v2c0 .53-.21 1.04-.586 1.414A2 2 0 0 1 40 46c-.53 0-1.04-.21-1.414-.586A2 2 0 0 1 38 44v-2h-2c-.53 0-1.04-.21-1.414-.586A2 2 0 0 1 34 40a2 2 0 0 1 2-2h2v-4h-2c-.53 0-1.04-.21-1.414-.586A2 2 0 0 1 34 32a2 2 0 0 1 2-2h2v-2a1.998 1.998 0 1 1 4 0v2h4v-2a1.998 1.998 0 1 1 4 0v2h2c.53 0 1.04.21 1.414.586S54 31.47 54 32s-.21 1.04-.586 1.414A2 2 0 0 1 52 34h-2v4h2c.53 0 1.04.21 1.414.586S54 39.47 54 40m-8-6h-4v4h4z" /><defs><linearGradient id="fsharp-official-icon-a-official-icon" x1={21.442} x2={49.942} y1={11.736} y2={59.236} gradientUnits="userSpaceOnUse"><stop stopColor="#c478e2" /><stop offset={1} stopColor="#8c3baf" /></linearGradient></defs></svg>;

export function FsharpIconLogo({
  title = "F#",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FsharpIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FsharpIconLogo;
