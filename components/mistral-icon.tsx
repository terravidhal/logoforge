/**
 * Mistral AI logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/mistral) · Artwork: official-site (trademark).
 * Mistral AI is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MistralIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 183 183" {...props}><path fill="#ffaf01" d="M33 33h24v23H33z" /><path fill="#ff8204" d="M33 56h47v24H33z" /><path fill="#fa500f" d="M33 80h118v23H33z" /><path fill="#e10500" d="M127 103h24v24h-24zm-47 0h24v24H80zm-47 0h24v24H33z" /><path fill="#c4001d" d="M104 127h70v23h-70zm-94 0h70v23H10z" /><path fill="#ff8204" d="M104 56h47v24h-47z" /><path fill="#ffaf01" d="M127 33h24v23h-24z" /></svg>;

export function MistralIconLogo({
  title = "Mistral AI",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MistralIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MistralIconLogo;
