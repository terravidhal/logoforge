/**
 * Flutter logo — Lockup vertical · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/flutter) · Artwork: official-site (trademark).
 * Flutter is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FlutterVerticalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" data-name="logo vector" viewBox="0 0 380 553.01" {...props}><path d="M190.45 379.59h-.21L88.1 277.46l58.3-58.52 160.43 160.65z" style={{
    fill: "#fff",
    isolation: "isolate",
    opacity: 0.72
  }} /><path d="M190.24 175.11 87.89 277.24l58.51 58.3 160.43-160.43zm0-174.89-.22-.22L0 189.8l58.52 58.51L306.61.22z" style={{
    fill: "#fff",
    isolation: "isolate",
    opacity: 0.72
  }} /><path d="M.11 451h57.7v11.29h-46v34.15h41.55v11.15H11.82v43.21H.11ZM70 451h11.85v99.79H70Zm32 94.46q-6.76-7.53-6.76-21.05v-44.73h11.84v42.93q0 10.17 4.6 14.91t12.4 4.74a18.3 18.3 0 0 0 10.65-3.2 21.8 21.8 0 0 0 7.27-8.36 24 24 0 0 0 2.57-10.88v-40.14h11.86v71.08h-11.3v-10.32h-.56a23.4 23.4 0 0 1-9.33 8.92 27.3 27.3 0 0 1-13.68 3.64q-12.78 0-19.56-7.54m89.15 6.11a18.2 18.2 0 0 1-6.2-3.83 17.3 17.3 0 0 1-4.18-6.24 23.8 23.8 0 0 1-1.4-8.66v-42.43H167v-10.73h12.4v-20.07h11.85v20.07h17.25v10.73h-17.28V530q0 6 2.22 8.83c1.77 2.1 4.33 3.14 7.67 3.14a14.45 14.45 0 0 0 7.81-2.37v11.57a19 19 0 0 1-4.25 1.39 30.6 30.6 0 0 1-5.51.42 22.4 22.4 0 0 1-8.01-1.41m48.98 0a18.1 18.1 0 0 1-6.2-3.83 17.3 17.3 0 0 1-4.18-6.24 23.6 23.6 0 0 1-1.4-8.66v-42.43H216v-10.73h12.4v-20.07h11.84v20.07h17.29v10.73h-17.34V530c0 4 .75 6.93 2.23 8.83 1.77 2.1 4.32 3.14 7.67 3.14a14.4 14.4 0 0 0 7.8-2.37v11.57a18.8 18.8 0 0 1-4.24 1.39 30.6 30.6 0 0 1-5.51.42 22.5 22.5 0 0 1-8.01-1.41m40.07-3.47a33.8 33.8 0 0 1-12.61-13.44 40.7 40.7 0 0 1-4.54-19.3 42.44 42.44 0 0 1 4.25-19 34.26 34.26 0 0 1 12.06-13.79 32.1 32.1 0 0 1 18.12-5.16 34.2 34.2 0 0 1 18.12 4.67A30.9 30.9 0 0 1 327.37 495a41.4 41.4 0 0 1 4.12 18.82 13.8 13.8 0 0 1-.42 3.62h-56.16a28.06 28.06 0 0 0 3.9 13.66 22.8 22.8 0 0 0 8.85 8.37 24 24 0 0 0 11.21 2.78q13.67 0 21.05-12.81l10 4.88A35.7 35.7 0 0 1 317.47 548q-7.86 5-19 5a34.7 34.7 0 0 1-18.27-4.9m38.73-40.42a23 23 0 0 0-2.51-8.92 19.23 19.23 0 0 0-7-7.53 22.06 22.06 0 0 0-12.06-3.06 20 20 0 0 0-14.15 5.37 25.83 25.83 0 0 0-7.59 14.14Zm20.23-28h11.29v11.42h.55a19.33 19.33 0 0 1 8.08-9.75 22.7 22.7 0 0 1 12.55-3.91A20.7 20.7 0 0 1 380 479v12.68a22.2 22.2 0 0 0-10-2.23 16.56 16.56 0 0 0-9.48 2.93 21.14 21.14 0 0 0-6.9 7.9 22.65 22.65 0 0 0-2.62 10.66v39.82h-11.83v-71.08Z" style={{
    fill: "#fff"
  }} /></svg>;

export function FlutterVerticalDarkLogo({
  title = "Flutter",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FlutterVerticalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FlutterVerticalDarkLogo;
