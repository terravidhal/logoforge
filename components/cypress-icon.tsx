/**
 * Cypress logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/cypress) · Artwork: official-site (MIT).
 * Cypress is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CypressIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" style={{
  "--bg": "#ffffff",
  "--mark": "#1B1E2E",
  "--ring-a": "#387263",
  "--ring-b": "#3A7867",
  "--ring-c": "#1B1E2E"
}} viewBox="0 0 64 64" {...props}><style>{"@media (prefers-color-scheme:dark){:root{--bg:#1B1E2E;--mark:#ffffff;--ring-a:#ACE8CF;--ring-b:#ACE8CF;--ring-c:#ffffff}}"}</style><rect width={64} height={64} rx={32} style={{
    fill: "var(--bg)"
  }} /><path d="M23.55 26.224c2.266 0 4.111 1.209 5.06 3.316l.075.165 3.805-1.292-.081-.195c-1.474-3.589-4.868-5.82-8.86-5.82-2.805 0-5.086.9-6.97 2.747-1.873 1.835-2.821 4.143-2.821 6.863 0 2.695.948 4.991 2.82 6.826 1.885 1.847 4.166 2.746 6.972 2.746 3.991 0 7.385-2.23 8.859-5.816l.08-.195-3.81-1.295-.072.17c-.85 2.072-2.74 3.31-5.057 3.31-1.579 0-2.911-.55-3.968-1.636-1.068-1.1-1.608-2.483-1.608-4.108 0-1.636.528-2.991 1.608-4.143 1.054-1.091 2.39-1.643 3.968-1.643" style={{
    fill: "var(--mark)"
  }} /><path d="M47.384 22.753 41.96 36.474l-5.459-13.721h-4.465l7.655 18.728-5.446 13.21-.253.6a1.27 1.27 0 0 1-.992.774q-.567.027-1.14.027V60q.592 0 1.186-.024a5.18 5.18 0 0 0 4.562-3.202l13.994-34.021z" style={{
    fill: "var(--mark)"
  }} /><path fill="url(#cypress-official-icon-g0-official-icon)" d="M7.908 32C7.908 18.695 18.695 7.908 32 7.908V4C16.536 4 4 16.536 4 32z" /><path fill="url(#cypress-official-icon-g1-official-icon)" d="M32 56.092C18.695 56.092 7.908 45.306 7.908 32H4c0 15.464 12.536 28 28 28z" /><path fill="url(#cypress-official-icon-g2-official-icon)" d="M32 7.908c13.306 0 24.092 10.787 24.092 24.092H60C60 16.536 47.464 4 32 4z" /><path fill="url(#cypress-official-icon-g3-official-icon)" d="M56.092 32c0 13.306-10.786 24.092-24.092 24.092V60c15.464 0 28-12.536 28-28z" /><defs><linearGradient id="cypress-official-icon-g0-official-icon" x1={4} x2={32} y1={32} y2={4} gradientUnits="userSpaceOnUse"><stop style={{
        stopColor: "var(--ring-a)"
      }} /><stop offset={1} stopColor="#58ce9d" /></linearGradient><linearGradient id="cypress-official-icon-g1-official-icon" x1={4} x2={32} y1={32} y2={60} gradientUnits="userSpaceOnUse"><stop style={{
        stopColor: "var(--ring-b)"
      }} /><stop offset={0.951} style={{
        stopColor: "var(--ring-c)"
      }} /></linearGradient><linearGradient id="cypress-official-icon-g2-official-icon" x1={32} x2={60} y1={4} y2={32} gradientUnits="userSpaceOnUse"><stop stopColor="#59ce9d" /><stop offset={1} stopColor="#58d09e" stopOpacity={0.37} /></linearGradient><linearGradient id="cypress-official-icon-g3-official-icon" x1={60} x2={32} y1={32} y2={60} gradientUnits="userSpaceOnUse"><stop stopColor="#58d09e" stopOpacity={0.41} /><stop offset={0.688} stopColor="#58d09e" stopOpacity={0} /></linearGradient></defs></svg>;

export function CypressIconLogo({
  title = "Cypress",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CypressIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CypressIconLogo;
