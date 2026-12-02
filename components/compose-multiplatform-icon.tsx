/**
 * Compose Multiplatform logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/compose-multiplatform) · Artwork: official-site (trademark).
 * Compose Multiplatform is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ComposeMultiplatformIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 56 64" {...props}><g clipPath="url(#compose-multiplatform-official-icon-a-official-icon)"><path fill="#6075f2" d="M55.162 16v32l-27.16 16L.842 48V16l27.16-16z" /><path fill="#6b57ff" d="M38.64 25.714v12.572L28 44.57V64l27.16-16V16z" /><path fill="url(#compose-multiplatform-official-icon-b-official-icon)" d="m28.002 44.572-10.64-6.286V25.714L.842 16v32l27.16 16z" /><path fill="url(#compose-multiplatform-official-icon-c-official-icon)" d="m17.362 25.714 10.64-6.285 10.64 6.285L55.162 16 28.002 0 .842 16z" /><path fill="#000" d="m28 19.43 10.669 6.285v12.572l-10.67 6.285-10.669-6.285V25.715z" /></g><defs><radialGradient id="compose-multiplatform-official-icon-b-official-icon" cx={0} cy={0} r={1} gradientTransform="matrix(47.1872 0 0 48.1507 18.068 16.504)" gradientUnits="userSpaceOnUse"><stop stopColor="#5383ec" /><stop offset={0.867} stopColor="#7f52ff" /></radialGradient><linearGradient id="compose-multiplatform-official-icon-c-official-icon" x1={41.634} x2={11.624} y1={0.43} y2={33.724} gradientUnits="userSpaceOnUse"><stop stopColor="#33c3ff" /><stop offset={0.878} stopColor="#5383ec" /></linearGradient><clipPath id="compose-multiplatform-official-icon-a-official-icon"><path fill="#fff" d="M0 0h56v64H0z" /></clipPath></defs></svg>;

export function ComposeMultiplatformIconLogo({
  title = "Compose Multiplatform",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ComposeMultiplatformIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ComposeMultiplatformIconLogo;
