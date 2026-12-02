/**
 * esbuild logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/esbuild) · Artwork: official-github (trademark).
 * esbuild is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const EsbuildWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fontFamily="sans-serif" viewBox="0 0 640 250" {...props}><circle cx={125} cy={125} r={75} fill="#ffcf00" /><path fill="none" stroke="#191919" strokeWidth={18} d="M85.625 89.375 121.25 125l-35.625 35.625m45-71.25L166.25 125l-35.625 35.625" /><text x={241} y={152} fill="#c9d1d9" fontSize={100} fontWeight="bold">{"esbuild"}</text><text x={241} y={184} fill="#c9d1d9" fontSize={21} fontStyle="italic">{"An extremely fast bundler for the web"}</text></svg>;

export function EsbuildWordmarkLogo({
  title = "esbuild",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <EsbuildWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default EsbuildWordmarkLogo;
