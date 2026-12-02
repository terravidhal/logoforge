/**
 * Planfix logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/planfix) · Artwork: official-site (trademark).
 * Planfix is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PlanfixIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 72 89" {...props}><g clipPath="url(#planfix-official-icon-a-official-icon)"><path fill="url(#planfix-official-icon-b-official-icon)" d="m67.193 88.714-31.578-13.52-31.579 13.52C2.136 89.426 0 88.003 0 85.868V4.27C0 1.898 1.9 0 4.036 0h62.92c2.136 0 4.036 1.898 4.036 4.27v81.598c.237 2.135-1.9 3.558-3.799 2.846" /><path fill="#fff" d="M55.084 16.605H21.606c-2.137 0-3.799 1.66-3.799 3.795v41.51c0 2.135 1.663 3.796 3.8 3.796s3.798-1.66 3.798-3.796V46.73h29.68L44.161 31.785zM40.364 38.19h-14.96V23.246h14.958l-5.46 7.59z" /><path fill="url(#planfix-official-icon-c-official-icon)" d="M70.992 85.868V32.023L55.084 16.604 44.162 31.787 55.084 46.73H25.405v15.18c0 2.135-1.662 3.796-3.799 3.796a3.85 3.85 0 0 1-2.75-1.142L31.288 77.04l4.326-1.846 31.578 13.52c1.9.712 4.036-.711 3.799-2.846" opacity={0.45} /></g><defs><linearGradient id="planfix-official-icon-b-official-icon" x1={0.382} x2={67.931} y1={91.18} y2={2.089} gradientUnits="userSpaceOnUse"><stop stopColor="#0eb8c5" /><stop offset={1} stopColor="#b4e133" /></linearGradient><linearGradient id="planfix-official-icon-c-official-icon" x1={85.878} x2={-1.664} y1={36.789} y2={95.641} gradientUnits="userSpaceOnUse"><stop offset={0.01} stopColor="#3fb54a" /><stop offset={1} stopColor="#00aacd" /></linearGradient><clipPath id="planfix-official-icon-a-official-icon"><path fill="#fff" d="M0 0h71.01v88.899H0z" /></clipPath></defs></svg>;

export function PlanfixIconLogo({
  title = "Planfix",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PlanfixIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PlanfixIconLogo;
