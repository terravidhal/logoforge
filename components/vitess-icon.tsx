/**
 * Vitess logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vitess) · Artwork: official-github (Apache-2.0).
 * Vitess is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VitessIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 207 250" {...props}><path fill="#ff8e50" d="m189 194.177 11.111 2.615c3.348.789 6.555-1.751 6.555-5.191V57.054c0-3.434-3.198-5.973-6.543-5.194L189 54.45zm-7.667-1.806v13.102c0 3.58-3.457 6.144-6.883 5.104L157 205.278v-18.636zM174.462 38.07c3.423-1.03 6.871 1.532 6.871 5.106v13.06L157 61.904V43.329z" style={{
    fill: "#ff8e50",
    fill: "color(display-p3 1 .5569 .3137)",
    fillOpacity: 1
  }} /><path fill="#e7481b" d="M181.333 192.37 157 186.642V61.903l24.333-5.667z" style={{
    fill: "#e7481b",
    fill: "color(display-p3 .9059 .2824 .1059)",
    fillOpacity: 1
  }} /><path fill="#ff8e50" d="m120 194.045 29.33 8.904v20.097c0 3.793-3.847 6.373-7.356 4.934L120 218.968zm21.984-173.387c3.508-1.43 7.346 1.152 7.346 4.94V45.64L120 54.474V29.618z" style={{
    fill: "#ff8e50",
    fill: "color(display-p3 1 .5569 .3137)",
    fillOpacity: 1
  }} /><path fill="#e7481b" d="M149.33 184.836v18.113L120 194.045V177.93zm0-121.146L120 70.52V54.473l29.33-8.834z" style={{
    fill: "#e7481b",
    fill: "color(display-p3 .9059 .2824 .1059)",
    fillOpacity: 1
  }} /><path fill="#c71e07" d="M149.33 184.835 120 177.93V70.521l29.33-6.831z" style={{
    fill: "#c71e07",
    fill: "color(display-p3 .78 .1182 .0276)",
    fillOpacity: 1
  }} /><path fill="#ff8e50" d="M104.021 1.56C107.576-.472 112 2.096 112 6.19v26.69L20.984 69.977a5.33 5.33 0 0 0-3.32 4.938v98.504a5.33 5.33 0 0 0 3.31 4.935L112 215.687v28.112c0 4.097-4.429 6.664-7.984 4.628L2.683 190.384A5.33 5.33 0 0 1 0 185.756V64.096a5.33 5.33 0 0 1 2.688-4.632z" style={{
    fill: "#ff8e50",
    fill: "color(display-p3 1 .5569 .3137)",
    fillOpacity: 1
  }} /><path fill="#e7481b" d="m112 56.883-65.205 19.64A5.33 5.33 0 0 0 43 81.631v85.082a5.33 5.33 0 0 0 3.784 5.102l65.216 19.8v24.072l-91.026-37.332a5.33 5.33 0 0 1-3.31-4.934V74.916a5.33 5.33 0 0 1 3.32-4.939L112 32.88z" style={{
    fill: "#e7481b",
    fill: "color(display-p3 .9059 .2824 .1059)",
    fillOpacity: 1
  }} /><path fill="#c71e07" d="m112 72.385-32.877 7.658A5.33 5.33 0 0 0 75 85.236v77.877a5.33 5.33 0 0 0 4.111 5.19L112 176.047v15.568l-65.216-19.8A5.33 5.33 0 0 1 43 166.713V81.631a5.33 5.33 0 0 1 3.795-5.108L112 56.883z" style={{
    fill: "#c71e07",
    fill: "color(display-p3 .78 .1182 .0276)",
    fillOpacity: 1
  }} /><path fill="#9e0c03" d="m112 176.047-32.889-7.743A5.334 5.334 0 0 1 75 163.112V85.237a5.334 5.334 0 0 1 4.123-5.195L112 72.385z" style={{
    fill: "#9e0c03",
    fill: "color(display-p3 .62 .0459 .0115)",
    fillOpacity: 1
  }} /></svg>;

export function VitessIconLogo({
  title = "Vitess",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VitessIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VitessIconLogo;
