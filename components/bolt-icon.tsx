/**
 * Bolt logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/bolt) · Artwork: official-site (MIT).
 * Bolt is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BoltIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" {...props}><rect width={16} height={16} fill="#000" rx={4} /><g filter="url(#bolt-official-icon-a-official-icon)"><path fill="#fff" fillRule="evenodd" d="M8.644 11.773c-.724 0-1.435-.258-1.843-.814l-.144.655L4 13l.287-1.386L6.222 3H8.59l-.684 3.036c.552-.594 1.066-.814 1.724-.814 1.422 0 2.37.918 2.37 2.598 0 1.732-1.092 3.954-3.356 3.954m.908-3.463c0 .801-.58 1.409-1.33 1.409-.42 0-.802-.155-1.052-.427l.368-1.589c.276-.271.592-.426.96-.426.567 0 1.054.413 1.054 1.033" clipRule="evenodd" /></g><defs><filter id="bolt-official-icon-a-official-icon" width={8} height={10} x={4} y={3} colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity={0} result="BackgroundImageFix" /><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" /><feOffset /><feGaussianBlur stdDeviation={0.019} /><feComposite in2="hardAlpha" k2={-1} k3={1} operator="arithmetic" /><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.95 0" /><feBlend in2="shape" result="effect1_innerShadow_2119_154" /></filter></defs></svg>;

export function BoltIconLogo({
  title = "Bolt",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BoltIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BoltIconLogo;
