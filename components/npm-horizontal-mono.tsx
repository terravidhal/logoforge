/**
 * npm logo — Lockup horizontal · mono (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/npm) · Artwork: official-github (trademark).
 * npm is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NpmHorizontalMonoLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 780 250" {...props}><path d="M240 250h100v-50h100V0H240zM340 50h50v100h-50zM480 0v200h100V50h50v150h50V50h50v150h50V0zM0 200h100V50h50v150h50V0H0z" style={{
    fill: "#231f20"
  }} /></svg>;

export function NpmHorizontalMonoLogo({
  title = "npm",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NpmHorizontalMonoLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NpmHorizontalMonoLogo;
