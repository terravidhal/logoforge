/**
 * Turbopack logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/turbopack) · Artwork: official-site (trademark).
 * Turbopack is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TurbopackIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100" {...props}><path fill="#fff" fillRule="evenodd" d="M38.3 36.26c-1.13 0-2.04.91-2.04 2.04v22.78c0 1.13.91 2.05 2.04 2.05h22.78c1.13 0 2.05-.92 2.05-2.05V38.3c0-1.13-.92-2.04-2.05-2.04zM21.88 20c-1.04 0-1.88.84-1.88 1.88V77.5c0 1.03.84 1.87 1.88 1.87H77.5c1.03 0 1.87-.84 1.87-1.87V21.88c0-1.04-.84-1.88-1.87-1.88z" clipRule="evenodd" style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><path fill="url(#turbopack-official-icon-dark-a-official-icon-dark)" d="M19.15 85.1h28.49V100H12.77c-2.51 0-4.85-.73-6.82-1.98L18.88 85.1zM87.23 0C94.28 0 100 5.72 100 12.77v74.46c0 7.05-5.72 12.77-12.77 12.77H53.48V85.1h27.37c2.35 0 4.26-1.9 4.26-4.25v-61.7c0-2.35-1.9-4.26-4.26-4.26H51.06V0zM14.9 80.82 1.86 93.86A12.7 12.7 0 0 1 0 87.23V51.06h14.9z" /><defs><linearGradient id="turbopack-official-icon-dark-a-official-icon-dark" x1={54.917} x2={5.699} y1={7.031} y2={55.915} gradientUnits="userSpaceOnUse"><stop stopColor="#0096ff" style={{
        stopColor: "#0096ff",
        stopColor: "color(display-p3 0 .5864 1)",
        stopOpacity: 1
      }} /><stop offset={1} stopColor="#ff1e56" style={{
        stopColor: "#ff1e56",
        stopColor: "color(display-p3 1 .1176 .3373)",
        stopOpacity: 1
      }} /></linearGradient></defs></svg>;

export function TurbopackIconDarkLogo({
  title = "Turbopack",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TurbopackIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TurbopackIconDarkLogo;
