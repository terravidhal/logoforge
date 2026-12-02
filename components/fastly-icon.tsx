/**
 * Fastly logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/fastly) · Artwork: official-site (trademark).
 * Fastly is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FastlyIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 324 119" {...props}><path fill="#e62b1e" d="M32.678 30.831H0V.85h101.56v29.981H68.875V118.3H32.678zM107.18.85h98.75v29.981h-62.55v14.462h62.55v28.212h-62.55v14.814h62.55V118.3h-98.75zm104.72 0h59.39C310.3.85 324 29.773 324 59.401c0 35.975-18.98 58.899-59.74 58.899H211.9zm36.2 87.469h14.05c22.49 0 25.66-18.337 25.66-29.27 0-7.41-2.46-27.865-28.47-27.865h-11.6z" /></svg>;

export function FastlyIconLogo({
  title = "Fastly",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FastlyIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FastlyIconLogo;
