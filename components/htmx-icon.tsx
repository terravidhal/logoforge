/**
 * htmx logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/htmx) · Artwork: official-site (other).
 * htmx is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const HtmxIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 145.793 90.22" {...props}><g style={{
    fill: "#000"
  }}><path d="M133.062 185.572v-6.862l5.11-2.729c2.81-1.5 9.355-4.99 14.542-7.755 5.188-2.765 9.435-5.146 9.437-5.292s-2.928-1.872-6.512-3.836c-6.514-3.57-8.739-4.793-17.683-9.718l-4.762-2.622-.07-7.48c-.039-4.114.027-7.44.146-7.39.12.05 10.121 5.745 22.227 12.657l22.01 12.568.002 5.458c.002 4.05-.082 5.526-.328 5.725-.182.146-5.807 3.273-12.501 6.946-12.978 7.123-16.213 8.9-25.431 13.973-3.22 1.771-5.928 3.22-6.02 3.22s-.167-3.088-.167-6.863m-79.317-4.952-22.029-12.609.071-5.576.072-5.576 6.085-3.324c3.347-1.828 10.729-5.866 16.404-8.974a9231 9231 0 0 1 14.42-7.883c2.256-1.227 4.847-2.645 5.759-3.15l1.658-.92-.07 6.92-.071 6.92-4.63 2.503c-2.547 1.376-6 3.228-7.673 4.115-3.856 2.043-16.775 8.993-16.881 9.08-.127.104.848.655 15.49 8.753l13.821 7.645.003 7.343c.001 4.038-.088 7.342-.198 7.342s-10.114-5.674-22.23-12.609" style={{
      fill: "#fff",
      fillOpacity: 1
    }} transform="translate(-31.716 -117.293)" /><path d="M86.871 207.078c.093-.241 5.047-20.084 11.01-44.095 5.962-24.01 10.964-44.113 11.115-44.673l.274-1.017h13.11l-4.403 17c-2.422 9.35-7.668 29.648-11.659 45.108l-7.255 28.109-6.18.003c-5.646.003-6.165-.035-6.012-.435" style={{
      fill: "#000",
      fillOpacity: 1
    }} transform="translate(-31.716 -117.293)" /><path d="M328.945 782.874c.032-.169 19.037-76.381 42.235-169.361l42.177-169.054 24.248-.334c22.723-.313 24.207-.196 23.58 1.844-.703 2.292-81.437 314.602-85.025 328.914l-2.08 8.299h-22.597c-12.428 0-22.57-.138-22.538-.308" style={{
      fill: "#000",
      fillOpacity: 1,
      strokeWidth: 1.22835,
      strokeDasharray: "none"
    }} transform="translate(-31.716 -117.293)scale(.26458)" /><path d="M328.949 782.874c.033-.169 19.022-76.381 42.196-169.361l42.134-169.054 24.287-.334c22.757-.313 24.246-.196 23.63 1.844-.63 2.083-84.538 326.834-86.255 333.832l-.83 3.38H351.5c-12.436 0-22.584-.137-22.55-.307" style={{
      fill: "#2a7fff",
      fillOpacity: 1,
      strokeWidth: 1.22948
    }} transform="translate(-31.716 -117.293)scale(.26458)" /></g></svg>;

export function HtmxIconLogo({
  title = "htmx",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <HtmxIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default HtmxIconLogo;
