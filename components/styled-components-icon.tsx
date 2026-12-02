/**
 * styled-components logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/styled-components) · Artwork: official-site (MIT).
 * styled-components is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const StyledComponentsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" {...props}><path d="m12.796 10.348 30.1 14.68-10.421 33.55-30.1-14.68z" style={{
    strokeWidth: 0,
    mixBlendMode: "soft-light",
    fill: "oklch(.8379 .2386 85.2743/.6)",
    stroke: "oklch(.8379 .2386 85.2743/.6)"
  }} /><path d="M61.625 20.103 51.204 53.652l-18.73 4.926 10.421-33.55z" style={{
    strokeWidth: 0,
    mixBlendMode: "soft-light",
    fill: "oklch(.7945 .258 149.7267/.6)",
    stroke: "oklch(.7945 .258 149.7267/.6)"
  }} /><path d="m31.525 5.422 30.1 14.68-18.73 4.927-30.099-14.68z" style={{
    strokeWidth: 0,
    mixBlendMode: "soft-light",
    fill: "oklch(.714 .1845 266.6025/.6)",
    stroke: "oklch(.714 .1845 266.6025/.6)"
  }} /><path d="m21.105 38.971-18.73 4.927 30.1 14.68 18.729-4.926z" style={{
    strokeWidth: 0,
    mixBlendMode: "soft-light",
    fill: "oklch(.7361 .2463 337.0433/.6)",
    stroke: "oklch(.7361 .2463 337.0433/.6)"
  }} /><path d="m31.525 5.422-18.729 4.926-10.42 33.55 18.729-4.927z" style={{
    strokeWidth: 0,
    mixBlendMode: "soft-light",
    fill: "oklch(.6979 .2752 25.7477/.6)",
    stroke: "oklch(.6979 .2752 25.7477/.6)"
  }} /><path d="m31.525 5.422-10.42 33.55 30.099 14.68 10.42-33.55z" style={{
    strokeWidth: 0,
    mixBlendMode: "soft-light",
    fill: "oklch(.6888 .2213 203.8675/.6)",
    stroke: "oklch(.6888 .2213 203.8675/.6)"
  }} /></svg>;

export function StyledComponentsIconLogo({
  title = "styled-components",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <StyledComponentsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default StyledComponentsIconLogo;
