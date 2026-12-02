/**
 * Docusaurus logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/docusaurus) · Artwork: official-site (MIT).
 * Docusaurus is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const DocusaurusIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" {...props}><g fill="#3ecc5f"><path d="M23 163c-7.4 0-14-4-17.3-10A20 20 0 0 0 3 163c0 11 9 20 20 20h20v-20zm141 20h9v-4h-8z" /><path d="M183 53V43c0-11-9-20-20-20H73c-4-8-6-8-10 0-4-8-6-8-10 0-4-8-6-8-10 0-7-9-9-5-10.3 2.3-9-3-10.3-1.7-7.3 7.3-9 2-10 3-2.4 10.4-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10 0 11 9 20 20 20h120c11 0 20-9 20-20" /></g><path fill="#fff" d="m183 83-70-4.3c-13.3-1.5-13.3-19.8 0-21.3l70-4.4" /><use x={60} href="#docusaurus-official-icon-a-official-icon" /><use x={50} href="#docusaurus-official-icon-b-official-icon" /><path fill="#ffff50" d="M103 183h60c11 0 20-9 20-20V93h-60c-11 0-20 9-20 20z" /><g fill="none" stroke="#000" strokeLinecap="round" strokeWidth={2}><path strokeWidth={5} d="M63 53a1 1 0 1 0-20 0" /><path strokeLinecap="butt" d="M183 62.6c-5 0-5 10-10 10.7-5 0-5-10-10-10s-5 9-10 9-5-8.5-10-8.5-5 8-10 8-5-7.25-10-7.25-5 6.5-10 6.5" /><path d="M168 113h-50m50 10h-50m50 10h-50m50 10h-50m50 10h-50m50 10h-50" /></g><circle cx={143} cy={39.3} r={2.5} /><circle cx={163} cy={38} r={2.5} /><circle cx={113} cy={71} r={1} /><path fill="#3ecc5f" d="M83 123h40v-20H83zm0 60h40v-40H83z" /><g id="docusaurus-official-icon-a-official-icon" fill="#44d860"><circle cx={123} cy={113} r={10} /><circle cx={128} cy={104.3} r={2.4} /><circle cx={131.7} cy={108} r={2.4} /><circle cx={133} cy={113} r={2.4} /><circle cx={131.7} cy={118} r={2.4} /><circle cx={128} cy={121.7} r={2.4} /></g><g id="docusaurus-official-icon-b-official-icon" fill="#44d860"><circle cx={123} cy={163} r={20} /><circle cx={113} cy={145.7} r={5} /><circle cx={123} cy={143} r={5} /><circle cx={133} cy={145.7} r={5} /><circle cx={140.3} cy={153} r={5} /><circle cx={143} cy={163} r={5} /></g></svg>;

export function DocusaurusIconLogo({
  title = "Docusaurus",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <DocusaurusIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default DocusaurusIconLogo;
