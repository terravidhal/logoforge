/**
 * Buildkite logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/buildkite) · Artwork: official-site (trademark).
 * Buildkite is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BuildkiteIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 480 320" {...props}><g clipPath="url(#buildkite-official-icon-a-official-icon)"><path fill="#14cc80" d="M320 160v160l160-80V80z" /><path fill="#30f2a2" d="M320 0v160l160-80z" /><path fill="#14cc80" d="M160 80v160l160-80V0z" /><path fill="#30f2a2" d="M0 0v160l160 80V80z" /></g><defs><clipPath id="buildkite-official-icon-a-official-icon"><path fill="#fff" d="M0 0h480v320H0z" /></clipPath></defs></svg>;

export function BuildkiteIconLogo({
  title = "Buildkite",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BuildkiteIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BuildkiteIconLogo;
