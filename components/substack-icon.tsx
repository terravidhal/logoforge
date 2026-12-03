/**
 * Substack logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/substack) · Artwork: official-site (trademark).
 * Substack is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SubstackIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" {...props}><g clipPath="url(#substack-official-icon-a-official-icon)"><rect width={64} height={64} fill="#ff6719" rx={14} style={{
      fill: "#ff6719",
      fill: "color(display-p3 1 .4039 .098)",
      fillOpacity: 1
    }} /><path fill="url(#substack-official-icon-b-official-icon)" d="M0 0h64v64H0z" /><g fill="#fff" filter="url(#substack-official-icon-c-official-icon)"><path d="M15.93 12.25h32.14v5.15H15.93zm0 9.303h32.14v5.152H15.93zm0 9.304v22.044L32 42.27 48.07 52.9V30.857z" style={{
        fill: "#fff",
        fillOpacity: 1
      }} /></g></g><defs><linearGradient id="substack-official-icon-b-official-icon" x1={32} x2={32} y1={76.5} y2={0} gradientUnits="userSpaceOnUse"><stop stopColor="#ff561e" style={{
        stopColor: "#ff561e",
        stopColor: "color(display-p3 1 .3382 .1176)",
        stopOpacity: 1
      }} /><stop offset={1} stopColor="#ff7014" style={{
        stopColor: "#ff7014",
        stopColor: "color(display-p3 1 .4392 .0784)",
        stopOpacity: 1
      }} /></linearGradient><clipPath id="substack-official-icon-a-official-icon"><rect width={64} height={64} fill="#fff" rx={14} style={{
        fill: "#fff",
        fillOpacity: 1
      }} /></clipPath><filter id="substack-official-icon-c-official-icon" width={56} height={56.901} x={4} y={12} colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity={0} result="BackgroundImageFix" /><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" /><feOffset dy={8} /><feGaussianBlur stdDeviation={4} /><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" /><feBlend in2="BackgroundImageFix" result="effect1_dropShadow_6798_67873" /><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" /><feOffset dy={4} /><feGaussianBlur stdDeviation={2} /><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" /><feBlend in2="effect1_dropShadow_6798_67873" result="effect2_dropShadow_6798_67873" /><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" /><feOffset dy={1} /><feComposite in2="hardAlpha" operator="out" /><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0" /><feBlend in2="effect2_dropShadow_6798_67873" result="effect3_dropShadow_6798_67873" /><feBlend in="SourceGraphic" in2="effect3_dropShadow_6798_67873" result="shape" /></filter></defs></svg>;

export function SubstackIconLogo({
  title = "Substack",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SubstackIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SubstackIconLogo;
