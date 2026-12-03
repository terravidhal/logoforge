/**
 * Zen Browser logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/zen-browser) · Artwork: official-github (other).
 * Zen Browser is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ZenBrowserIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1024 1024" {...props}><g filter="url(#zen-browser-official-icon-a-official-icon)"><rect width={860} height={860} x={82} y={82} fill="#f76f53" rx={155.371} /></g><circle cx={512.439} cy={512.439} r={113.02} stroke="#f2f0e3" strokeWidth={25.195} /><circle cx={512.439} cy={512.438} r={197.737} stroke="#f2f0e3" strokeWidth={41.992} /><circle cx={512.439} cy={512.439} r={298.266} stroke="#f2f0e3" strokeWidth={58.789} /><defs><filter id="zen-browser-official-icon-a-official-icon" width={875.117} height={878.477} x={74.441} y={80.32} colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity={0} result="BackgroundImageFix" /><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" /><feMorphology in="SourceAlpha" operator="dilate" radius={0.84} result="effect1_dropShadow_641_2274" /><feOffset dy={5.879} /><feGaussianBlur stdDeviation={3.359} /><feComposite in2="hardAlpha" operator="out" /><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" /><feBlend in2="BackgroundImageFix" result="effect1_dropShadow_641_2274" /><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" /><feOffset dy={10.078} /><feGaussianBlur stdDeviation={3.359} /><feComposite in2="hardAlpha" operator="out" /><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" /><feBlend in2="effect1_dropShadow_641_2274" result="effect2_dropShadow_641_2274" /><feBlend in="SourceGraphic" in2="effect2_dropShadow_641_2274" result="shape" /></filter></defs></svg>;

export function ZenBrowserIconLogo({
  title = "Zen Browser",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ZenBrowserIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ZenBrowserIconLogo;
