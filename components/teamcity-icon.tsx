/**
 * TeamCity logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/teamcity) · Artwork: official-site (trademark).
 * TeamCity is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TeamcityIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" {...props}><defs><linearGradient id="teamcity-official-icon-a-official-icon" x1={7.671} x2={61.125} y1={64.392} y2={39.609} gradientUnits="userSpaceOnUse"><stop offset={0.1} stopColor="#3bea62" /><stop offset={0.59} stopColor="#6b57ff" /></linearGradient><linearGradient id="teamcity-official-icon-b-official-icon" x1={59.932} x2={1.337} y1={59.675} y2={1.08} gradientUnits="userSpaceOnUse"><stop offset={0.26} stopColor="#6b57ff" /><stop offset={0.65} stopColor="#07c3f2" /></linearGradient></defs><path fill="#3bea62" d="M6 47.55v12.26a4.125 4.125 0 0 0 4.19 4.124l11.044-.176a4.12 4.12 0 0 0 3.066-1.44L57.006 24.16c.64-.748.993-1.7.993-2.685v-11.35A4.125 4.125 0 0 0 53.874 6H42.871c-1.189 0-2.32.514-3.104 1.409L7.021 44.833A4.12 4.12 0 0 0 6 47.55" /><path fill="url(#teamcity-official-icon-a-official-icon)" d="M6 49.015v10.862a4.125 4.125 0 0 0 4.125 4.125h12.566q.3 0 .598-.044l37.184-5.448A4.125 4.125 0 0 0 64 54.429V39.03a4.125 4.125 0 0 0-4.126-4.125l-18.504.005c-.426 0-.85.066-1.254.195L8.87 45.085A4.13 4.13 0 0 0 6 49.015" /><path fill="url(#teamcity-official-icon-b-official-icon)" d="M0 4.126v34.127c0 1.658.993 3.155 2.52 3.8L39.942 57.85c.518.219 1.076.33 1.638.324l18.33-.15A4.125 4.125 0 0 0 64 53.899V36.234c0-.806-.235-1.593-.678-2.266L42.213 1.858A4.12 4.12 0 0 0 38.766 0H4.125A4.125 4.125 0 0 0 0 4.125" /><path fill="#000" d="M52 12H12v40h40z" /><path fill="#fff" d="M30.044 28.46a7.3 7.3 0 0 0 2.744 2.786v-.002q1.747 1.013 3.902 1.013 1.822 0 3.344-.675a6.86 6.86 0 0 0 2.535-1.892 6.44 6.44 0 0 0 1.356-2.793h-3.066a4.02 4.02 0 0 1-2.326 2.38 4.9 4.9 0 0 1-1.822.333q-1.33 0-2.401-.664a4.6 4.6 0 0 1-1.678-1.828q-.605-1.163-.605-2.62t.605-2.621a4.6 4.6 0 0 1 1.678-1.828q1.071-.664 2.4-.664.987 0 1.823.333a4 4 0 0 1 1.43.948q.596.617.896 1.432h3.066a6.44 6.44 0 0 0-1.356-2.793 6.9 6.9 0 0 0-2.535-1.892q-1.523-.675-3.344-.675-2.156 0-3.902 1.013a7.3 7.3 0 0 0-2.744 2.787q-.996 1.774-.997 3.96c0 2.187.333 2.779.997 3.961M16.002 16.995h12.036v2.637h-4.545v12.37h-2.926v-12.37h-4.566zM33 44.001H17v3h16z" /></svg>;

export function TeamcityIconLogo({
  title = "TeamCity",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TeamcityIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TeamcityIconLogo;
