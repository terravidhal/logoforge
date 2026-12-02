/**
 * Babylon.js logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/babylonjs) · Artwork: official-github (Apache-2.0).
 * Babylon.js is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BabylonjsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" {...props}><path d="m29.39 14.58-2.94-1.7-2.82 1.63 2.94 1.7zm-15.96 1.63 9.4-5.42L20 9.15l-9.39 5.43zm3.63 5.49L20 23.39l2.94-1.69L20 20z" style={{
    fill: "#e0684b"
  }} /><path d="M26.57 16.21v7.58L20 27.58l-6.57-3.79v-7.58l-2.82-1.63v10.84L20 30.85l9.39-5.43V14.58z" style={{
    fill: "#bb464b"
  }} /><path d="m20 16.61-2.94 1.69v3.4L20 20l2.94 1.7v-3.4z" style={{
    fill: "#bb464b"
  }} /><path d="m26.57 16.21-3.63 2.09v3.4L20 23.39v4.19l6.57-3.79z" style={{
    fill: "#e0ded8"
  }} /><path d="m13.43 16.21 3.63 2.09v3.4L20 23.39v4.19l-6.57-3.79z" style={{
    fill: "#d5d2ca"
  }} /><path d="m22.83 10.79 3.62 2.09-2.82 1.63 2.94 1.7-3.63 2.09L20 16.61l-2.94 1.69-3.63-2.09z" style={{
    fill: "#fff"
  }} /></svg>;

export function BabylonjsIconLogo({
  title = "Babylon.js",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BabylonjsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BabylonjsIconLogo;
