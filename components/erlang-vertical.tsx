/**
 * Erlang logo — Lockup vertical (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/erlang) · Artwork: official-site (Apache-2.0).
 * Erlang is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ErlangVerticalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fillRule="evenodd" strokeLinejoin="round" strokeMiterlimit={2} viewBox="0 0 1594 1397" {...props}><g fillRule="nonzero"><path fill="#a90432" d="M250.596 1009.23C126.958 878.21 54.616 697.209 54.8 481.255c-.167-190.988 59.838-355.15 162.996-480.067l-.162.062H.8v1008h249.646zm1141.972.088c53.262-57.05 100.987-124.234 144.233-201.067l-240-119.996c-84.292 137.029-207.554 263.158-378 263.996-248.071-.838-345.538-212.967-345-486h927c1.238-30.826 1.238-45.159 0-59.996 6.05-162.438-37-298.976-115.312-405.305l-.405.3h208.717v1008h-201.687zM588.8 232.25c10.262-123.617 107.725-206.746 222-207 115.054.254 198.183 83.383 201 207z" /><path fill="#231f20" d="M132.8 1180.251v-41.996H3.8v248.996h129v-42h-81v-65.996h78v-42.004h-78v-57zm219 102c32.159-4.775 49.817-36.637 51-68.996-1.183-52.942-35.5-74.846-84-75h-66v248.996h48v-98.996l60 98.996h60zm-51-105h6c26.188.987 45.842 6.962 45 39 .842 29.363-18.146 37.325-45 36h-6zm270-38.996h-48v248.996h117v-42h-69zm315 197.996 21 51h51l-93-255h-39l-99 255h51l21-51zm-12-38.996h-60l27-93zm174 89.996h51v-168l132.001 174h36v-254.996h-51v168l-132-174.004h-36zm429.001-132v39h54c-1.125 31.346-26.775 57.9-57 57-47.733.9-71.387-45.233-72-87 .613-41.208 23.934-89.333 72-89.996 25.225.663 46.55 17.921 57 39l42-21.004c-18.47-38.904-55.783-60.48-99-60-74.387-.48-122.025 60.92-123 132 .975 69.313 47.283 131.046 120 132 78.534-.954 114.846-63.683 114-135v-6z" /></g></svg>;

export function ErlangVerticalLogo({
  title = "Erlang",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ErlangVerticalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ErlangVerticalLogo;
