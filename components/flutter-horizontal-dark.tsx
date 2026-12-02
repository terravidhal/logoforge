/**
 * Flutter logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/flutter) · Artwork: official-site (trademark).
 * Flutter is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FlutterHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" data-name="logo vector" viewBox="0 0 584.91 170" {...props}><path d="M85.29 170h-.09l-45.74-45.74 26.11-26.21L137.41 170z" style={{
    fill: "#fff",
    isolation: "isolate",
    opacity: 0.72
  }} /><path d="m85.2 78.42-45.84 45.74 26.21 26.11 71.84-71.85zM85.2.1l-.1-.1L0 85l26.21 26.21L137.31.1z" style={{
    fill: "#fff",
    isolation: "isolate",
    opacity: 0.72
  }} /><path d="M207.29 37h57.35v11.24h-45.71v33.95h41.28v11.08h-41.28v43h-11.64Zm69.47 0h11.78v99.2h-11.78Zm31.81 93.94q-6.72-7.48-6.72-20.93V65.55h11.77v42.67q0 10.13 4.58 14.83t12.32 4.71a18.25 18.25 0 0 0 10.59-3.18 21.56 21.56 0 0 0 7.2-8.32 23.7 23.7 0 0 0 2.57-10.81v-39.9h11.78v70.66h-11.23V126h-.55a23.3 23.3 0 0 1-9.29 8.87 27.17 27.17 0 0 1-13.58 3.6q-12.7-.05-19.44-7.53m88.62 6.06a18.15 18.15 0 0 1-6.17-3.8 17.35 17.35 0 0 1-4.15-6.21 23.5 23.5 0 0 1-1.39-8.61V76.22h-12.33V65.55h12.33V45.6h11.77v19.95h17.18v10.67h-17.18v39.37c0 4 .74 6.89 2.22 8.78q2.63 3.12 7.62 3.12a14.36 14.36 0 0 0 7.76-2.36v11.5a18.7 18.7 0 0 1-4.23 1.39 30 30 0 0 1-5.47.41 22.2 22.2 0 0 1-7.96-1.43m48.68 0a18.2 18.2 0 0 1-6.16-3.8 17.4 17.4 0 0 1-4.16-6.21 23.5 23.5 0 0 1-1.38-8.61V76.22h-12.33V65.55h12.33V45.6h11.77v19.95h17.18v10.67h-17.18v39.37c0 4 .74 6.89 2.21 8.78q2.64 3.12 7.63 3.12a14.3 14.3 0 0 0 7.75-2.36v11.5a18.5 18.5 0 0 1-4.22 1.39 30.3 30.3 0 0 1-5.48.41 22.3 22.3 0 0 1-7.96-1.43m39.83-3.43a33.7 33.7 0 0 1-12.53-13.37 40.44 40.44 0 0 1-4.51-19.2 42.24 42.24 0 0 1 4.22-18.84 34.2 34.2 0 0 1 12-13.71 32 32 0 0 1 18-5.12 34 34 0 0 1 18 4.63 30.76 30.76 0 0 1 11.72 12.83 41.3 41.3 0 0 1 4.09 18.71 13.7 13.7 0 0 1-.42 3.6h-55.83a27.9 27.9 0 0 0 3.89 13.58 22.47 22.47 0 0 0 8.79 8.31 23.76 23.76 0 0 0 11.15 2.77q13.58 0 20.92-12.74l10 4.85a35.55 35.55 0 0 1-12.4 13.59q-7.83 5-18.91 5a34.56 34.56 0 0 1-18.18-4.89m38.51-40.18a23 23 0 0 0-2.5-8.87 19 19 0 0 0-7-7.48 21.9 21.9 0 0 0-12-3.05 19.9 19.9 0 0 0-14.06 5.34 25.64 25.64 0 0 0-7.55 14.06Zm20.1-27.84h11.23v11.36h.55a19.2 19.2 0 0 1 8-9.7 22.5 22.5 0 0 1 12.47-3.89 20.65 20.65 0 0 1 8.31 1.53v12.61a22.1 22.1 0 0 0-10-2.21 16.47 16.47 0 0 0-9.42 2.91 21.1 21.1 0 0 0-6.8 7.84 22.7 22.7 0 0 0-2.56 10.63v39.58h-11.77V65.55Z" style={{
    fill: "#fff"
  }} /></svg>;

export function FlutterHorizontalDarkLogo({
  title = "Flutter",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FlutterHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FlutterHorizontalDarkLogo;
