/**
 * Next.js logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/nextjs) · Artwork: official-site (trademark).
 * Next.js is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NextjsIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100" {...props}><mask id="nextjs-official-icon-dark-a-official-icon-dark" width={100} height={100} x={0} y={0} maskUnits="userSpaceOnUse" style={{
    maskType: "alpha"
  }}><circle cx={50} cy={50} r={50} fill="#000" style={{
      fill: "#000",
      fillOpacity: 1
    }} /></mask><g mask="url(#nextjs-official-icon-dark-a-official-icon-dark)"><circle cx={50} cy={50} r={48.335} fill="#000" stroke="#fff" strokeWidth={3.33} style={{
      fill: "#000",
      fillOpacity: 1,
      stroke: "#fff",
      strokeOpacity: 1
    }} /><path fill="url(#nextjs-official-icon-dark-b-official-icon-dark)" d="M83.06 87.51 38.41 30H30v39.98h6.73V38.55l41.05 53.03a50 50 0 0 0 5.28-4.07" /><path fill="url(#nextjs-official-icon-dark-c-official-icon-dark)" d="M63.889 30h6.667v40h-6.667z" /></g><defs><linearGradient id="nextjs-official-icon-dark-b-official-icon-dark" x1={60.556} x2={80.278} y1={64.722} y2={89.167} gradientUnits="userSpaceOnUse"><stop stopColor="#fff" style={{
        stopColor: "white",
        stopOpacity: 1
      }} /><stop offset={0.604} stopColor="#fff" stopOpacity={0} style={{
        stopColor: "none",
        stopOpacity: 0
      }} /><stop offset={1} stopColor="#fff" stopOpacity={0} style={{
        stopColor: "none",
        stopOpacity: 0
      }} /></linearGradient><linearGradient id="nextjs-official-icon-dark-c-official-icon-dark" x1={67.222} x2={67.111} y1={30} y2={59.375} gradientUnits="userSpaceOnUse"><stop stopColor="#fff" style={{
        stopColor: "white",
        stopOpacity: 1
      }} /><stop offset={1} stopColor="#fff" stopOpacity={0} style={{
        stopColor: "none",
        stopOpacity: 0
      }} /></linearGradient></defs></svg>;

export function NextjsIconDarkLogo({
  title = "Next.js",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NextjsIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NextjsIconDarkLogo;
