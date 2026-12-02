/**
 * Proton Mail logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/protonmail) · Artwork: official-site (trademark).
 * Proton Mail is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ProtonmailIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 36 36" {...props}><g clipPath="url(#protonmail-official-icon-dark-a-official-icon-dark)"><path fill="#fff" d="M0 10C0 4.477 4.477 0 10 0h16c5.523 0 10 4.477 10 10v16c0 5.523-4.477 10-10 10H10C4.477 36 0 31.523 0 26z" /><path fill="url(#protonmail-official-icon-dark-b-official-icon-dark)" fillRule="evenodd" d="M20.97 15.57h.001l-6.114 6.787L7 13.71V9.98c0-.43.5-.664.829-.39l8.717 7.24c.843.7 2.065.7 2.908 0z" clipRule="evenodd" /><path fill="url(#protonmail-official-icon-dark-c-official-icon-dark)" d="m24.286 12.816-3.316 2.753.001.001-4.39 3.878a2.02 2.02 0 0 1-2.633.04L7 13.707v11.088C7 26.052 8.019 27 9.276 27h15.01l1.571-7.056z" /><path fill="url(#protonmail-official-icon-dark-d-official-icon-dark)" fillRule="evenodd" d="M24.286 12.819V27h2.438A2.276 2.276 0 0 0 29 24.724V9.978c0-.428-.5-.663-.829-.389z" clipRule="evenodd" /></g><defs><linearGradient id="protonmail-official-icon-dark-b-official-icon-dark" x1={15.255} x2={7.877} y1={22.477} y2={-3.155} gradientUnits="userSpaceOnUse"><stop stopColor="#e3d9ff" /><stop offset={1} stopColor="#7341ff" /></linearGradient><linearGradient id="protonmail-official-icon-dark-d-official-icon-dark" x1={36.115} x2={19.256} y1={38.364} y2={1.848} gradientUnits="userSpaceOnUse"><stop offset={0.271} stopColor="#e3d9ff" /><stop offset={1} stopColor="#7341ff" /></linearGradient><radialGradient id="protonmail-official-icon-dark-c-official-icon-dark" cx={0} cy={0} r={1} gradientTransform="matrix(21.9907 0 0 20.624 25.775 14.552)" gradientUnits="userSpaceOnUse"><stop offset={0.556} stopColor="#6d4aff" /><stop offset={0.994} stopColor="#aa8eff" /></radialGradient><clipPath id="protonmail-official-icon-dark-a-official-icon-dark"><path fill="#fff" d="M0 0h36v36H0z" /></clipPath></defs></svg>;

export function ProtonmailIconDarkLogo({
  title = "Proton Mail",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ProtonmailIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ProtonmailIconDarkLogo;
