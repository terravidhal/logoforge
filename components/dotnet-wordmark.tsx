/**
 * .NET logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/dotnet) · Artwork: official-github (CC0-1.0).
 * .NET is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const DotnetWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 323 121" {...props}><path fill="#512bd4" d="M11.607 120.333q-4.836 0-8.222-3.223Q0 113.804 0 109.259q0-4.629 3.385-7.934 3.386-3.306 8.222-3.306 4.917 0 8.303 3.306 3.466 3.305 3.466 7.934 0 4.545-3.466 7.851-3.386 3.223-8.303 3.223m128.893-1.818h-20.957l-55.216-87.11a39 39 0 0 1-3.466-6.859h-.483q.644 3.802.644 16.281v77.688h-18.54V0h22.329l53.361 85.043q3.386 5.289 4.353 7.273h.323q-.807-4.71-.807-15.95V0H140.5zm90.283 0h-64.888V0h62.309v16.695h-43.125v33.554h39.739v16.612h-39.739v35.042h45.704zM323 16.695h-33.21v101.82h-19.184V16.695h-33.13V0H323z" /></svg>;

export function DotnetWordmarkLogo({
  title = ".NET",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <DotnetWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default DotnetWordmarkLogo;
