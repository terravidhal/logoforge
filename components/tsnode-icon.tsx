/**
 * ts-node logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/tsnode) · Artwork: official-github (trademark).
 * ts-node is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TsnodeIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="21.5 10 96.5 85" {...props}><defs><clipPath id="tsnode-official-icon-a-official-icon" clipPathUnits="userSpaceOnUse"><path d="M504.163-311.254 397.24-249.538c-4 2.306-6.46 6.57-6.46 11.184v123.535c0 4.616 2.46 8.878 6.455 11.188l106.924 61.768a12.93 12.93 0 0 0 12.924 0l106.947-61.768a12.92 12.92 0 0 0 6.458-11.188v-123.53c0-4.619-2.46-8.883-6.46-11.189l-106.95-61.716a12.9 12.9 0 0 0-6.458-1.73c-2.23 0-4.46.574-6.456 1.73" style={{
        display: "inline",
        fill: "#fff",
        fillOpacity: 1,
        stroke: "none",
        strokeWidth: 2.54459572
      }} /></clipPath></defs><g style={{
    display: "inline"
  }}><path d="m238.756 373.131-42.02-24.254a5.07 5.07 0 0 1-2.539-4.395v-48.548c0-1.814.967-3.489 2.537-4.397l42.02-24.274a5.08 5.08 0 0 1 5.079 0l42.029 24.274a5.08 5.08 0 0 1 2.538 4.397v48.546a5.07 5.07 0 0 1-2.539 4.397l-42.03 24.254a5.06 5.06 0 0 1-2.538.68 5.06 5.06 0 0 1-2.537-.68" style={{
      display: "inline",
      fill: "#2261a8",
      fillOpacity: 1,
      stroke: "none"
    }} transform="matrix(.85414 0 0 -.85414 -136.623 325.684)" /></g><g style={{
    display: "inline"
  }}><g aria-label="TS" clipPath="url(#tsnode-official-icon-a-official-icon)" style={{
      fontStyle: "normal",
      fontWeight: 400,
      fontSize: "179.62197876px",
      lineHeight: 1.25,
      fontFamily: "sans-serif",
      letterSpacing: 0,
      wordSpacing: 0,
      fill: "#fff",
      fillOpacity: 1,
      stroke: "none",
      strokeWidth: 4.49055004,
      strokeOpacity: 1
    }} transform="translate(-101.924 111.655)scale(.33567)"><path d="M463.029-49.656h25.146v-100.048h34.847v-22.093h-94.84v22.093h34.847zm112.61 1.616c23.889 0 41.671-12.393 41.671-35.025 0-21.015-12.034-30.356-33.409-39.516l-6.287-2.694c-10.777-4.67-15.447-7.724-15.447-15.268 0-6.107 4.67-10.777 12.035-10.777 7.184 0 11.854 3.053 16.165 10.777l19.579-12.573c-8.263-14.55-19.758-20.118-35.744-20.118-22.453 0-36.822 14.37-36.822 33.23 0 20.476 12.034 30.176 30.176 37.9l6.286 2.694c11.496 5.03 18.322 8.083 18.322 16.704 0 7.185-6.646 12.394-17.064 12.394-12.394 0-19.4-6.466-24.788-15.268l-20.476 11.855c7.364 14.55 22.452 25.686 45.803 25.686" style={{
        fontStyle: "normal",
        fontVariant: "normal",
        fontWeight: 700,
        fontStretch: "normal",
        fontSize: "179.61877441px",
        fontFamily: "&quot",
        fontVariantLigatures: "normal",
        fontVariantCaps: "normal",
        fontVariantNumeric: "normal",
        fontFeatureSettings: "normal",
        textAlign: "start",
        writingMode: "horizontal-tb",
        textAnchor: "start",
        fill: "#fff",
        fillOpacity: 1,
        stroke: "none",
        strokeWidth: 4.49055004,
        strokeOpacity: 1
      }} /></g></g></svg>;

export function TsnodeIconLogo({
  title = "ts-node",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TsnodeIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TsnodeIconLogo;
