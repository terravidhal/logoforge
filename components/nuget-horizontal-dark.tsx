/**
 * NuGet logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/nuget) · Artwork: official-github (trademark).
 * NuGet is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NugetHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 94 28" {...props}><g data-name="Layer 2"><g data-name="Top Blue"><text style={{
        fontSize: 24,
        fontFamily: "&quot",
        fill: "#fff"
      }} transform="translate(32.33 21.33)">{"nuget"}</text><path d="M17.87 4.34h-6.68A6.16 6.16 0 0 0 5 10.51v6.68a6.16 6.16 0 0 0 6.16 6.16h6.68A6.16 6.16 0 0 0 24 17.18v-6.67a6.16 6.16 0 0 0-6.13-6.17m-8.16 7.8a2.5 2.5 0 1 1 2.5-2.5 2.5 2.5 0 0 1-2.5 2.51Zm8 9.17a4 4 0 1 1 4-4 4 4 0 0 1-4.02 4.01Z" data-name="mark" style={{
        fill: "#fff"
      }} /><circle cx={2} cy={2} r={2} style={{
        fill: "#fff"
      }} /></g></g></svg>;

export function NugetHorizontalDarkLogo({
  title = "NuGet",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NugetHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NugetHorizontalDarkLogo;
