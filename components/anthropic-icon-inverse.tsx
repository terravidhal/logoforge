/**
 * Anthropic logo — Icon · inverse (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/anthropic) · Artwork: official-site (trademark).
 * Anthropic is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AnthropicIconInverseLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 92 64" {...props}><path fill="#faf9f5" d="M65.92 0H51.931L77.44 64h13.989zM25.509 0 0 64h14.263l5.217-13.44h26.686L51.383 64h14.263L40.137 0zm-1.416 38.674 8.73-22.491 8.73 22.491z" /></svg>;

export function AnthropicIconInverseLogo({
  title = "Anthropic",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AnthropicIconInverseLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AnthropicIconInverseLogo;
