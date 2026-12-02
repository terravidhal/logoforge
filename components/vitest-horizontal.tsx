/**
 * Vitest logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vitest) · Artwork: official-site (trademark).
 * Vitest is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VitestHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 77 47" {...props}><path fill="#22ff84" d="M36.765 42.974a1.13 1.13 0 0 1-1.653.36L15.964 29.406a1.13 1.13 0 0 1-.466-.916V11.706c0-.924 1.05-1.458 1.797-.916l11.712 8.518a2.263 2.263 0 0 0 3.303-.72l9.7-17.244c.2-.355.577-.577.986-.577h15.575c.866 0 1.411.933.987 1.687L36.765 42.97z" /><mask id="vitest-official-lockup-horizontal-a-official-lockup-horizontal" width={45} height={44} x={15} y={0} maskUnits="userSpaceOnUse" style={{
    maskType: "alpha"
  }}><path fill="#000" d="M36.765 42.973a1.13 1.13 0 0 1-1.653.36L15.964 29.407a1.13 1.13 0 0 1-.466-.916V11.706c0-.924 1.05-1.459 1.797-.916l11.712 8.518a2.263 2.263 0 0 0 3.303-.72l9.7-17.244c.2-.355.577-.577.986-.577h15.575c.866 0 1.411.933.987 1.687L36.765 42.97z" /></mask><g mask="url(#vitest-official-lockup-horizontal-a-official-lockup-horizontal)"><g filter="url(#vitest-official-lockup-horizontal-b-official-lockup-horizontal)"><ellipse cx={14.031} cy={3.391} fill="#00ccc6" rx={14.031} ry={3.391} transform="rotate(130.547 24.66 9.628)scale(1 -1)" /></g><g filter="url(#vitest-official-lockup-horizontal-c-official-lockup-horizontal)"><ellipse cx={14.031} cy={6.087} fill="#00ccc6" rx={14.031} ry={6.087} transform="rotate(53.967 -21.78 50.176)scale(-1 1)" /></g><g filter="url(#vitest-official-lockup-horizontal-d-official-lockup-horizontal)"><ellipse cx={21.942} cy={12.962} fill="#7f0" rx={6.374} ry={5.551} transform="rotate(23.13 21.942 12.962)" /></g><g filter="url(#vitest-official-lockup-horizontal-e-official-lockup-horizontal)"><ellipse cx={56.273} cy={16.718} fill="#7f0" rx={5.615} ry={24.534} transform="rotate(23.13 56.273 16.718)" /></g><g filter="url(#vitest-official-lockup-horizontal-f-official-lockup-horizontal)"><ellipse cx={4.985} cy={10.069} fill="#97ffe2" rx={4.985} ry={10.069} transform="rotate(135 25.049 17.234)scale(-1 1)" /></g></g><path fill="#fff" d="M6.919 0c-9.198 13.166-9.252 33.575 0 46.789h6.215c-9.25-13.214-9.196-33.623 0-46.789zM69.34 0h-6.215c9.199 13.167 9.253 33.575 0 46.789h6.215c9.25-13.214 9.196-33.622 0-46.789" /><defs><filter id="vitest-official-lockup-horizontal-b-official-lockup-horizontal" width={37.343} height={40.162} x={22.791} y={-10.067} colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity={0} result="BackgroundImageFix" /><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur result="effect1_foregroundBlur_2002_17380" stdDeviation={4.596} /></filter><filter id="vitest-official-lockup-horizontal-c-official-lockup-horizontal" width={37.605} height={42.185} x={-0.371} y={9.415} colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity={0} result="BackgroundImageFix" /><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur result="effect1_foregroundBlur_2002_17380" stdDeviation={4.596} /></filter><filter id="vitest-official-lockup-horizontal-d-official-lockup-horizontal" width={30.894} height={29.756} x={6.494} y={-1.916} colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity={0} result="BackgroundImageFix" /><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur result="effect1_foregroundBlur_2002_17380" stdDeviation={4.596} /></filter><filter id="vitest-official-lockup-horizontal-e-official-lockup-horizontal" width={40.253} height={63.725} x={36.147} y={-15.145} colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity={0} result="BackgroundImageFix" /><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur result="effect1_foregroundBlur_2002_17380" stdDeviation={4.596} /></filter><filter id="vitest-official-lockup-horizontal-f-official-lockup-horizontal" width={34.276} height={34.275} x={34.214} y={-16.075} colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity={0} result="BackgroundImageFix" /><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur result="effect1_foregroundBlur_2002_17380" stdDeviation={4.596} /></filter></defs></svg>;

export function VitestHorizontalLogo({
  title = "Vitest",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VitestHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VitestHorizontalLogo;
