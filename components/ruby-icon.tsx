/**
 * Ruby logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/ruby) · Artwork: official-site (other).
 * Ruby is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RubyIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" data-name="\u30EC\u30A4\u30E4\u30FC_1" viewBox="0 0 500 500" {...props}><defs><linearGradient id="ruby-official-icon-a-official-icon" x1={491.84} x2={355.9} y1={112.59} y2={203.82} data-name="\u540D\u79F0\u672A\u8A2D\u5B9A\u30B0\u30E9\u30C7\u30FC\u30B7\u30E7\u30F3 3" gradientTransform="matrix(1 0 0 -1 0 500.11)" gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#871101" /><stop offset={0} stopColor="#871101" /><stop offset={0.99} stopColor="#911209" /><stop offset={1} stopColor="#911209" /></linearGradient><linearGradient xlinkHref="#ruby-official-icon-a-official-icon" id="ruby-official-icon-b-official-icon" x1={383.07} x2={247.13} y1={-49.49} y2={41.73} data-name="\u540D\u79F0\u672A\u8A2D\u5B9A\u30B0\u30E9\u30C7\u30FC\u30B7\u30E7\u30F3 3" /><linearGradient id="ruby-official-icon-c-official-icon" x1={450.53} x2={346.82} y1={208.6} y2={301.54} data-name="\u540D\u79F0\u672A\u8A2D\u5B9A\u30B0\u30E9\u30C7\u30FC\u30B7\u30E7\u30F3 11" gradientTransform="matrix(1 0 0 -1 0 500.11)" gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#7e110b" /><stop offset={0} stopColor="#7e110b" /><stop offset={0.99} stopColor="#9e0c00" /><stop offset={1} stopColor="#9e0c00" /></linearGradient></defs><path d="M387.37 329.1 101.9 498.61l369.63-25.08L500 100.82z" style={{
    fillRule: "evenodd",
    fill: "#e2242a"
  }} /><path d="M472.14 473.28 440.37 254l-86.54 114.27z" style={{
    fillRule: "evenodd",
    fill: "url(#ruby-official-icon-a-official-icon)"
  }} /><path d="M472.57 473.28 239.82 455l-136.68 43.14z" style={{
    fillRule: "evenodd",
    fill: "url(#ruby-official-icon-b-official-icon)"
  }} /><path d="m103.47 498.18 58.14-190.48-127.95 27.36zM353.81 368.9l-53.5-209.56L147.2 302.86z" style={{
    fillRule: "evenodd",
    fill: "#e62923"
  }} /><path d="M487.86 162.29 343.13 44.09l-40.3 130.29z" style={{
    fillRule: "evenodd",
    fill: "#e62923"
  }} /><path d="m420.18 1.94-85.12 47.04-53.7-47.67zM0 398.96l35.66-65.04-28.85-77.47z" style={{
    fillRule: "evenodd",
    fill: "#e62923"
  }} /><path d="m4.9 254 29.02 82.32 126.1-28.29 143.97-133.8 40.63-129.05L280.65 0 171.88 40.71c-34.27 31.87-100.76 94.94-103.16 96.12C66.35 138.04 24.81 216.55 4.9 254" style={{
    fillRule: "evenodd",
    fill: "#fcb19d"
  }} /><path d="M106.8 106.12c74.27-73.64 170.01-117.15 206.76-80.08 36.72 37.07-2.22 127.16-76.49 200.78-74.27 73.61-168.83 119.52-205.55 82.45-36.74-37.05 1.01-129.54 75.28-203.15" style={{
    fillRule: "evenodd",
    fill: "#e2242a"
  }} /><path d="m103.47 498.11 57.69-191.09 191.59 61.55c-69.27 64.96-146.32 119.87-249.28 129.54" style={{
    fill: "#b8211c",
    fillRule: "evenodd"
  }} /><path d="m304.24 173.85 49.18 194.82c57.87-60.84 109.8-126.26 135.24-207.16z" style={{
    fillRule: "evenodd",
    fill: "url(#ruby-official-icon-c-official-icon)"
  }} /><path d="M488.16 162.49c19.68-59.41 24.23-144.63-68.59-160.45l-76.16 42.07 144.76 118.38ZM0 398.1c2.73 98.04 73.46 99.51 103.59 100.37l-69.6-162.55z" style={{
    fill: "#b8211c",
    fillRule: "evenodd"
  }} /><path d="M304.52 174.15c44.47 27.33 134.08 82.22 135.9 83.23 2.82 1.59 38.64-60.39 46.76-95.42zM161.08 307.02l77.12 148.79c45.6-24.73 81.31-54.86 114.02-87.14zm-127.39 29.1L22.76 466.24c20.62 28.16 48.98 30.61 78.74 28.42-21.53-53.58-64.53-160.7-67.81-158.53ZM342.96 44.44l153.21 21.5c-8.18-34.65-33.29-57.01-76.09-64z" style={{
    fillRule: "evenodd",
    fill: "#cf251f"
  }} /></svg>;

export function RubyIconLogo({
  title = "Ruby",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RubyIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RubyIconLogo;
