/**
 * RubyGems logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/rubygems) · Artwork: official-site (trademark).
 * RubyGems is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RubygemsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" {...props}><g fill="#010101"><path d="m68.8 69.9-.1-.1L46.5 92l53.9 53.8 22.2-22.1L154.3 92l-22.2-22.2v-.1H68.7" /><path d="m100.2 10.6-78.5 45v90l78.5 45 78.5-45v-90zM163.7 137l-63.5 36.6L36.7 137V64l63.5-36.6L163.7 64z" /></g></svg>;

export function RubygemsIconLogo({
  title = "RubyGems",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RubygemsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RubygemsIconLogo;
