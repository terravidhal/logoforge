/**
 * Raycast logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/raycast) · Artwork: official-site (trademark).
 * Raycast is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RaycastIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 228 228" {...props}><g clipPath="url(#raycast-official-icon-dark-a-official-icon-dark)"><path fill="#ff6363" fillRule="evenodd" d="M57 147.207V171L-.052 113.948l11.955-11.864zM80.793 171H57l57.052 57.052 11.903-11.903zm135.317-45.11L228 114 114 0l-11.89 11.89L147.155 57h-27.229L88.482 25.583 76.58 37.473l19.58 19.579H82.53v88.469H171v-13.614l19.579 19.579 11.89-11.903L171 108.048V80.819zM62.952 51.049l-11.89 11.903L63.82 75.71l11.89-11.903zM164.193 152.29l-11.852 11.89 12.759 12.759 11.903-11.891zM37.421 76.58 25.53 88.47 57 119.951V96.145zM131.842 171h-23.794l31.483 31.469 11.89-11.89z" clipRule="evenodd" /></g><defs><clipPath id="raycast-official-icon-dark-a-official-icon-dark"><path fill="#fff" d="M0 0h228v228H0z" /></clipPath></defs></svg>;

export function RaycastIconDarkLogo({
  title = "Raycast",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RaycastIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RaycastIconDarkLogo;
