/**
 * Zsh logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/zsh) · Artwork: official-site (other).
 * Zsh is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ZshIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 672 672" {...props}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="89 76 672 672" {...props}><g stroke="#f15a24" strokeLinecap="round" strokeLinejoin="round"><path strokeWidth={32.147} d="M403 230 104.5 585.5" /><circle cx={180.216} cy={309.716} r={61.614} strokeWidth={50.204} /><circle cx={326.265} cy={505.97} r={61.614} strokeWidth={50.204} /><path strokeWidth={32.147} d="M739.645 576.61H526.486" /></g></svg><style>{"@media (prefers-color-scheme:light){:root{filter:none}}"}</style></svg>;

export function ZshIconLogo({
  title = "Zsh",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ZshIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ZshIconLogo;
