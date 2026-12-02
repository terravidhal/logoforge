/**
 * C# logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/csharp) · Artwork: official-github (CC0-1.0).
 * C# is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CsharpIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 72 72" {...props}><path fill="url(#csharp-official-icon-a-official-icon)" d="M8 24.452v23.094c0 2.858 1.524 5.5 4 6.928l20 11.548a8 8 0 0 0 8 0l20-11.548a8 8 0 0 0 4-6.928V24.452c0-2.858-1.524-5.5-4-6.928L40 5.978a8 8 0 0 0-8 0L12 17.524a8 8 0 0 0-4 6.928" /><path fill="#fff" d="M22 32v8a1.998 1.998 0 1 0 4 0 1.998 1.998 0 1 1 4 0 6 6 0 1 1-12 0v-8a6 6 0 1 1 12 0 1.998 1.998 0 1 1-4 0 1.998 1.998 0 1 0-4 0m32 8a2 2 0 0 1-2 2h-2v2c0 .53-.21 1.04-.586 1.414A2 2 0 0 1 48 46c-.53 0-1.04-.21-1.414-.586A2 2 0 0 1 46 44v-2h-4v2c0 .53-.21 1.04-.586 1.414A2 2 0 0 1 40 46a2 2 0 0 1-2-2v-2h-2a1.998 1.998 0 1 1 0-4h2v-4h-2a1.998 1.998 0 1 1 0-4h2v-2a1.998 1.998 0 1 1 4 0v2h4v-2a1.998 1.998 0 1 1 4 0v2h2c.53 0 1.04.21 1.414.586S54 31.47 54 32s-.21 1.04-.586 1.414A2 2 0 0 1 52 34h-2v4h2c.53 0 1.04.21 1.414.586S54 39.47 54 40m-8-6h-4v4h4z" /><defs><linearGradient id="csharp-official-icon-a-official-icon" x1={13.5} x2={40.5} y1={18.5} y2={65.5} gradientUnits="userSpaceOnUse"><stop stopColor="#927be5" /><stop offset={1} stopColor="#512bd4" /></linearGradient></defs></svg>;

export function CsharpIconLogo({
  title = "C#",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CsharpIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CsharpIconLogo;
