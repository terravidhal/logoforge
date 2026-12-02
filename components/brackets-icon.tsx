/**
 * Brackets logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/brackets) · Artwork: official-site (trademark).
 * Brackets is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BracketsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 48 48" {...props}><path fill="url(#brackets-official-icon-a-official-icon)" d="M47.438 33.755c0 5.162-4.224 9.386-9.386 9.386H9.948c-5.162 0-9.385-4.224-9.385-9.386V9.557C.563 4.395 4.786.172 9.948.172h28.104c5.162 0 9.386 4.223 9.386 9.385z" /><path fill="#115a91" d="M38.052 43.14H9.948c-5.162 0-9.385-4.223-9.385-9.385v3.906c0 5.162 4.223 9.386 9.385 9.386h28.104c5.162 0 9.386-4.224 9.386-9.386v-3.906c0 5.162-4.224 9.386-9.386 9.386" /><path fill="#fff" d="M41.969 32.971a4.7 4.7 0 0 1-4.701 4.7H10.732a4.7 4.7 0 0 1-4.7-4.7v-22.63a4.7 4.7 0 0 1 4.7-4.7h26.536a4.7 4.7 0 0 1 4.7 4.7z" /><path fill="#4d4d4d" d="M22.047 9.547v5.469h-6.64v12.5h6.64v5.859h-12.5V9.547zm15.625 0v23.828h-12.5v-5.86h7.031v-12.5h-7.031V9.548z" /><defs><linearGradient id="brackets-official-icon-a-official-icon" x1={24} x2={24} y1={0.172} y2={43.141} gradientUnits="userSpaceOnUse"><stop stopColor="#29abe2" /><stop offset={0.476} stopColor="#28a9e1" /><stop offset={0.664} stopColor="#23a2dc" /><stop offset={0.801} stopColor="#1a96d4" /><stop offset={0.913} stopColor="#0e85c9" /><stop offset={1} stopColor="#0071bc" /></linearGradient></defs></svg>;

export function BracketsIconLogo({
  title = "Brackets",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BracketsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BracketsIconLogo;
