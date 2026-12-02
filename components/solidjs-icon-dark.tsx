/**
 * Solid logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/solidjs) · Artwork: official-site (trademark).
 * Solid is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SolidjsIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-label="Solid" viewBox="0 0 200.97 187.15" {...props}><defs><linearGradient id="solidjs-official-icon-dark-a-official-icon-dark" x1={69.799} x2={191.203} y1={15.85} y2={65.703} gradientUnits="userSpaceOnUse"><stop stopColor="#65c5ff" /><stop offset={1} stopColor="#0aa0ef" /></linearGradient><linearGradient id="solidjs-official-icon-dark-b-official-icon-dark" x1={161.665} x2={-0.983} y1={65.823} y2={133.997} gradientUnits="userSpaceOnUse"><stop stopColor="#0aa0ef" /><stop offset={1} stopColor="#65c5ff" /></linearGradient></defs><path fill="url(#solidjs-official-icon-dark-a-official-icon-dark)" d="M200.972 39.433S133.981-9.626 82.159 1.695l-3.792 1.258c-7.584 2.516-13.904 6.29-17.696 11.32l-2.528 3.775-18.96 32.705 32.864 6.289c13.904 8.805 31.599 12.579 48.031 8.805l58.142 11.32z" /><path fill="#fff" d="m60.673 39.433-5.056 1.257c-21.488 6.29-27.808 26.416-16.432 44.026 12.64 16.353 39.183 25.158 60.67 18.868l78.367-26.415s-66.991-49.057-117.55-37.736" /><path fill="url(#solidjs-official-icon-dark-b-official-icon-dark)" d="M164.316 96.037a56.9 56.9 0 0 0-27.44-18.655 57.14 57.14 0 0 0-33.23-.213l-78.367 25.158L0 146.352l141.565 23.9 25.279-45.284c5.056-8.805 3.792-18.868-2.528-28.93" /><path fill="#fff" d="M139.037 141.108a56.9 56.9 0 0 0-27.44-18.656 57.15 57.15 0 0 0-33.23-.213L0 147.397s66.99 50.315 118.813 37.736l3.792-1.257c21.488-6.29 29.071-26.416 16.432-42.768" /></svg>;

export function SolidjsIconDarkLogo({
  title = "Solid",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SolidjsIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SolidjsIconDarkLogo;
