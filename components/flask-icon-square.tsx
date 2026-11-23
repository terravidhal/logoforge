/**
 * Flask logo — App icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/flask) · Artwork: official-github (other).
 * Flask is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FlaskIconSquareLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" style={{
  fillRule: "evenodd",
  clipRule: "evenodd",
  strokeLinejoin: "round",
  strokeMiterlimit: 2
}} viewBox="0 0 500 500" {...props}><path d="M0 0h500v500H0z" style={{
    fill: "none"
  }} /><path d="M500 50v400c0 27.596-22.404 50-50 50H50c-27.596 0-50-22.404-50-50V50C0 22.404 22.404 0 50 0h400c27.596 0 50 22.404 50 50" style={{
    fill: "url(#flask-official-icon-square-a-official-icon-square)"
  }} /><path d="M500 398.646V450c0 27.596-22.404 50-50 50h-94.111L185.437 329.549c13.541 12.279 29.511 22.845 48.242 29.888 34.453 12.98 78.356 14.208 133.703-8.084l.307 1.569c.273 1.757 2.388 3.616 5.253 2.49l9.193-3.582c3.156-1.194 3.173-3.616 2.712-5.185l11.837-4.622c1.331-.512 5.458-3.701 1.91-8.716h-.034l-7.283-11.12c-1.091-1.211-2.78-1.672-4.264-1.075l-9.346 3.599c-1.109-1.228-2.712-1.688-4.281-1.074-3.054 1.194-6.124 2.404-9.177 3.598-.989.376-1.262 1.109-1.074 2.064l.597 2.917c-17.227 1.859-46.342.938-72.421-19.547-11.53-9.039-22.343-21.831-31.366-39.723l-83.923 42.769-13.246-10.755c30.258-15.419 60.532-30.837 90.79-46.256-1.961-5.083-3.872-10.592-10.404-35.238l-98.082 43.893-11.828-11.828 106.976-47.876c-1.534-13.88-5.728-53.736-5.56-71.67v-.017c-.027-1.894-.184-2.827-.85-3.504zM111.438 213.21c1.272 1.164 3.414 1.356 5.594.397l.75-.324a239 239 0 0 0 2.181 8.452z" style={{
    fill: "#3b808b"
  }} /><path d="M234.668 135.985c-.034-2.49-.29-3.326-1.62-4.094-1.263-.835-3.173-.852-4.998-.051l-122.804 52.584c-1.825.802-3.548 2.405-4.469 4.145s-1.023 3.582-.307 4.895l10.251 18.83.136.222c1.109 1.757 3.616 2.217 6.175 1.091l.75-.324c3.207 13.441 8.46 30.258 15.47 42.248l106.976-47.876c-1.535-13.884-5.731-53.761-5.56-71.687zm8.494 87.481-103.019 46.103c6.055 11.478 13.525 23.656 22.633 35.391 30.258-15.419 60.532-30.837 90.79-46.256-1.961-5.083-3.872-10.592-10.404-35.238M398.56 333.307l-7.283-11.12c-1.091-1.211-2.78-1.672-4.264-1.075l-9.346 3.599c-1.109-1.228-2.712-1.688-4.281-1.074-3.054 1.194-6.124 2.404-9.177 3.598-.989.376-1.262 1.109-1.074 2.064l.597 2.917c-17.227 1.859-46.342.938-72.421-19.547-11.53-9.039-22.343-21.831-31.366-39.723l-86.85 44.26c15.879 17.449 35.818 32.919 60.584 42.231 34.453 12.98 78.356 14.208 133.703-8.084l.307 1.569c.273 1.757 2.388 3.616 5.253 2.49l9.193-3.582c3.156-1.194 3.173-3.616 2.712-5.185l11.837-4.622c1.331-.512 5.458-3.701 1.91-8.716z" style={{
    fill: "#fff",
    fillRule: "nonzero"
  }} /><defs><linearGradient id="flask-official-icon-square-a-official-icon-square" x1={0} x2={1} y1={0} y2={0} gradientTransform="matrix(0 500 -500 0 267.59 0)" gradientUnits="userSpaceOnUse"><stop offset={0} style={{
        stopColor: "#bdddeb",
        stopOpacity: 1
      }} /><stop offset={1} style={{
        stopColor: "#53a9d1",
        stopOpacity: 1
      }} /></linearGradient></defs></svg>;

export function FlaskIconSquareLogo({
  title = "Flask",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FlaskIconSquareLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FlaskIconSquareLogo;
