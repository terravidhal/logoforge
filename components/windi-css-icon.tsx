/**
 * Windi CSS logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/windi-css) · Artwork: official-site (MIT).
 * Windi CSS is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const WindiCssIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128" {...props}><path fill="url(#windi-css-official-icon-a-official-icon)" d="M67.079 31.581C67.079 21.886 59.192 14 49.498 14c-10.218 0-16.326 7.66-16.326 15.07H43.22c0-2.085 1.948-5.024 6.279-5.024 4.154 0 7.534 3.381 7.534 7.535 0 4.155-3.032 7.535-10.679 7.535H19v10.047h27.353c12.906 0 20.726-7.887 20.726-17.582m0 0C67.079 21.886 59.192 14 49.498 14c-10.218 0-16.326 7.66-16.326 15.07H43.22c0-2.085 1.948-5.024 6.279-5.024 4.154 0 7.534 3.381 7.534 7.535 0 4.155-3.032 7.535-10.679 7.535H19v10.047h27.353c12.906 0 20.726-7.887 20.726-17.582" /><path fill="url(#windi-css-official-icon-b-official-icon)" d="M89.367 96.419c0 9.695-7.887 17.581-17.582 17.581-10.217 0-16.325-7.66-16.325-15.07h10.046c0 2.085 1.95 5.024 6.28 5.024 4.154 0 7.534-3.381 7.534-7.535s-3.82-7.535-10.679-7.535H38.288V78.838H68.64c12.906 0 20.726 7.886 20.726 17.58m0 0c0 9.695-7.887 17.581-17.582 17.581-10.217 0-16.325-7.66-16.325-15.07h10.046c0 2.085 1.95 5.024 6.28 5.024 4.154 0 7.534-3.381 7.534-7.535s-3.82-7.535-10.679-7.535H38.288V78.838H68.64c12.906 0 20.726 7.886 20.726 17.58" /><path fill="url(#windi-css-official-icon-c-official-icon)" d="M92 29.5c-11.081 0-18.898 8.427-18.898 19.508H82C82 43.5 86 39.5 92 39.5s9 4 9 9.508-3.896 10.046-14.5 10.046H19v10.047h69c15.703 0 23-10.093 23-20.093 0-11.081-7.5-19.508-19-19.508" /><path fill="url(#windi-css-official-icon-d-official-icon)" d="M32.17 78.838H19v10.13h13.17z" /><defs><linearGradient id="windi-css-official-icon-a-official-icon" x1={27} x2={85} y1={22.5} y2={114} gradientUnits="userSpaceOnUse"><stop offset={0.078} stopColor="#54c8f1" /><stop offset={0.573} stopColor="#41a2ef" /><stop offset={1} stopColor="#3386ee" /></linearGradient><linearGradient id="windi-css-official-icon-b-official-icon" x1={27} x2={85} y1={22.5} y2={114} gradientUnits="userSpaceOnUse"><stop offset={0.078} stopColor="#54c8f1" /><stop offset={0.573} stopColor="#41a2ef" /><stop offset={1} stopColor="#3386ee" /></linearGradient><linearGradient id="windi-css-official-icon-c-official-icon" x1={27} x2={85} y1={22.5} y2={114} gradientUnits="userSpaceOnUse"><stop offset={0.078} stopColor="#54c8f1" /><stop offset={0.573} stopColor="#41a2ef" /><stop offset={1} stopColor="#3386ee" /></linearGradient><linearGradient id="windi-css-official-icon-d-official-icon" x1={27} x2={85} y1={22.5} y2={114} gradientUnits="userSpaceOnUse"><stop offset={0.078} stopColor="#54c8f1" /><stop offset={0.573} stopColor="#41a2ef" /><stop offset={1} stopColor="#3386ee" /></linearGradient></defs></svg>;

export function WindiCssIconLogo({
  title = "Windi CSS",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <WindiCssIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default WindiCssIconLogo;
