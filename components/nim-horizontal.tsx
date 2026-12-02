/**
 * Nim logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/nim) · Artwork: official-site (other).
 * Nim is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NimHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 222 61" {...props}><g style={{
    display: "inline"
  }}><path d="M774.838 652.613v-39h19.5c5.5 0 10.5 5 10.5 10.5v28.5h-7v-27c0-2.72-2-5-5-5h-11v37zm43.001 0v-39h7v39zm0-48h7v-8l-7 5zm27 48h-7v-39h38.5c6 0 10.5 4.5 10.5 10.5v28.5l-7 5v-32c0-3-2-5-5-5h-9v32h-7v-32h-14z" style={{
      fill: "#fff",
      fillOpacity: 1,
      stroke: "none"
    }} transform="translate(-664.838 -596.613)" /><path d="M709.691 596.613s-3.41 2.695-6.887 5.371c-3.576-.113-10.59.687-14.391 2.07a85 85 0 0 1-6.578-4.667s-2.63 4.522-4.282 7.177c-2.452 1.304-4.914 2.77-7.108 4.71a391 391 0 0 1-5.607-2.289c3.38 6.817 5.652 13.642 11.832 17.745 9.839-15.54 55.56-14.107 65.602-.089 6.49-3.385 9.014-10.668 11.566-17.392-.28.093-3.752 1.255-6.004 2.114-1.344-1.463-4.512-3.713-6.313-4.8-1.708-3.127-4.194-7.353-4.194-7.353s-2.944 2.19-6.357 4.58c-4.61-.852-10.187-1.886-14.877-1.63-3.193-2.624-6.402-5.547-6.402-5.547" style={{
      fill: "#f3d400",
      fillOpacity: 1,
      stroke: "none"
    }} transform="translate(-664.838 -596.613)" /><path d="m668.332 623.471 8.117 19.657c14.096 18.597 50.092 19.89 65.785.36 3.713-8.369 8.723-20.13 8.723-20.13-4.026 5.964-10.578 10.081-14.613 12.3-2.867 1.57-9.483 2.52-9.483 2.52l-17.37-9.002-17.47 8.821s-6.527-1.048-9.483-2.43c-5.964-3.184-9.976-6.946-14.206-12.096" style={{
      fill: "#ffe953",
      fillOpacity: 1,
      stroke: "none"
    }} transform="translate(-664.838 -596.613)" /></g></svg>;

export function NimHorizontalLogo({
  title = "Nim",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NimHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NimHorizontalLogo;
