/**
 * esbuild logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/esbuild) · Artwork: official-github (trademark).
 * esbuild is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const EsbuildIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" {...props}><circle cx={100} cy={100} r={100} fill="#ffcf00" /><path fill="none" stroke="#191919" strokeWidth={24} d="M47.5 52.5 95 100l-47.5 47.5m60-95L155 100l-47.5 47.5" /></svg>;

export function EsbuildIconLogo({
  title = "esbuild",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <EsbuildIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default EsbuildIconLogo;
