/**
 * Anthropic logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/anthropic) · Artwork: official-site (trademark).
 * Anthropic is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AnthropicIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 92 64" {...props}><path fill="#141413" d="M66.492 0h-13.99l25.51 64H92zM26.08 0 .571 64h14.263l5.217-13.44h26.686L51.954 64h14.263L40.71 0zm-1.415 38.674 8.73-22.491 8.729 22.491z" /></svg>;

export function AnthropicIconLogo({
  title = "Anthropic",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AnthropicIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AnthropicIconLogo;
