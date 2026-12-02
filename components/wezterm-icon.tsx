/**
 * WezTerm logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/wezterm) · Artwork: official-github (MIT).
 * WezTerm is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const WeztermIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 55.011 55" {...props}><defs><linearGradient id="wezterm-official-icon-a-official-icon"><stop offset={0} style={{
        stopColor: "#2b383f",
        stopOpacity: 1
      }} /><stop offset={1} style={{
        stopColor: "#172024",
        stopOpacity: 1
      }} /></linearGradient><linearGradient xlinkHref="#wezterm-official-icon-a-official-icon" id="wezterm-official-icon-b-official-icon" x1={66.096} x2={66.096} y1={43.677} y2={98.113} gradientUnits="userSpaceOnUse" /></defs><path d="M48.657 43.207h33a11 11 45 0 1 11 11v33a11 11 135 0 1-11 11h-33a11 11 45 0 1-11-11v-33a11 11 135 0 1 11-11" style={{
    opacity: 1,
    fill: "url(#wezterm-official-icon-b-official-icon)",
    fillOpacity: 1,
    stroke: "none",
    strokeWidth: 7.01263,
    strokeLinecap: "butt",
    strokeLinejoin: "round",
    strokeMiterlimit: 4,
    strokeDasharray: "none"
  }} transform="translate(-37.657 -43.207)" /><g aria-label="$W" style={{
    fontStyle: "normal",
    fontVariant: "normal",
    fontWeight: 400,
    fontStretch: "normal",
    fontSize: "47.9778px",
    lineHeight: 1.25,
    fontFamily: "&quot",
    fill: "#4e49ee",
    fillOpacity: 1,
    strokeWidth: 0.264583
  }}><path d="M47.08 66.907c0-1.247 1.247-2.015 4.27-2.015l-1.008 5.517c-1.871-1.247-3.263-2.399-3.263-3.502m8.06 13.626c0 1.295-1.296 2.159-4.27 2.303l1.055-5.854c1.871 1.248 3.215 2.351 3.215 3.55m-5.278 11.994.912-5.421c7.244-.672 10.075-3.599 10.075-6.813 0-3.31-4.03-5.901-7.725-8.156l1.344-7.101c1.535.144 3.358.432 5.517.863l.624-4.941c-1.631-.24-3.167-.336-4.606-.432l1.104-5.278-4.75-.048-.912 5.374c-7.244.576-10.075 3.598-10.075 6.813 0 3.262 4.03 5.757 7.724 7.916l-1.343 7.437c-1.727-.096-3.838-.384-6.285-.816l-.96 4.942c2.063.24 3.982.384 5.71.432l-1.056 5.181zm31.272-3.789h5.374c.671-5.614 1.63-16.936 2.254-29.746h-5.133c-.144 3.022-.672 21.014-.864 22.501h-.144c-1.295-4.846-2.35-8.78-3.646-13.577h-2.927c-1.247 4.797-2.11 8.396-3.406 13.577h-.192c-.144-1.487-.96-19.479-1.056-22.501h-5.325c.624 12.81 1.535 24.132 2.207 29.746h5.277l3.695-14.25z" style={{
      fontStyle: "normal",
      fontVariant: "normal",
      fontWeight: 400,
      fontStretch: "normal",
      fontSize: "47.9778px",
      fontFamily: "&quot",
      fill: "#4e49ee",
      fillOpacity: 1,
      strokeWidth: 0.264583
    }} transform="matrix(.84051 0 0 .84424 -26.028 -34.858)" /></g></svg>;

export function WeztermIconLogo({
  title = "WezTerm",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <WeztermIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default WeztermIconLogo;
