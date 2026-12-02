/**
 * Refine logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/refine) · Artwork: official-site (MIT).
 * Refine is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RefineIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 48 48" {...props}><rect width={48} height={48} fill="#09090b" rx={9} /><path fill="url(#refine-official-icon-a-official-icon)" fillRule="evenodd" d="M26.385 8.563a5.33 5.33 0 0 0-4.77 0l-10.667 5.333A5.33 5.33 0 0 0 8 18.666v10.667a5.33 5.33 0 0 0 2.948 4.77l10.667 5.334c1.501.75 3.269.75 4.77 0l10.667-5.333A5.33 5.33 0 0 0 40 29.334V18.666a5.33 5.33 0 0 0-2.948-4.77zm-7.718 10.104a5.333 5.333 0 1 1 10.666 0v10.666a5.333 5.333 0 1 1-10.666 0z" clipRule="evenodd" /><path fill="url(#refine-official-icon-b-official-icon)" d="M26.667 18.667a2.667 2.667 0 1 1-5.334 0 2.667 2.667 0 0 1 5.334 0" /><defs><radialGradient id="refine-official-icon-a-official-icon" cx={0} cy={0} r={1} gradientTransform="matrix(0 32 -32 0 24 8)" gradientUnits="userSpaceOnUse"><stop stopColor="#a3e635" /><stop offset={1} stopColor="#2dd4bf" /></radialGradient><radialGradient id="refine-official-icon-b-official-icon" cx={0} cy={0} r={1} gradientTransform="matrix(0 32 -32 0 24 8)" gradientUnits="userSpaceOnUse"><stop stopColor="#a3e635" /><stop offset={1} stopColor="#2dd4bf" /></radialGradient></defs></svg>;

export function RefineIconLogo({
  title = "Refine",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RefineIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RefineIconLogo;
