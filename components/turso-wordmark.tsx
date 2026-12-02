/**
 * Turso logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/turso) · Artwork: official-site (trademark).
 * Turso is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TursoWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 621 240" {...props}><path fill="#183134" d="m60.055 84.42 31.07 3.82v89.59h27.96V88.24l30.89-3.82V62.17h-89.92zm166.28 47.11c0 13.04-6.36 22.23-19.59 22.23s-19.93-9.02-19.93-22.06V62.17h-27.96v69.53c0 28.91 14.9 48.3 47.56 48.3s47.89-20.56 47.89-48.47V62.17h-27.96v69.36zm118.04-34.93c0-21.89-12.23-34.43-36.5-34.43h-39.85v115.66h27.8v-47.47h7.54l22.77 47.47h29.97l-26.46-52.81c9.38-5.68 14.74-15.54 14.74-28.41zm-38.85 11.03h-9.71V86.24h9.71c6.19 0 10.04 4.18 10.04 10.53s-3.68 10.86-10.04 10.86m102.99 1.84-14.57-5.68c-7.87-3.01-10.55-6.35-10.55-11.2s3.18-8.69 9.55-8.69 10.21 5.01 10.05 12.2h25.78c1.18-20.56-8.7-36.1-36-36.1-22.6 0-37.34 14.04-37.34 34.26 0 14.04 6.19 25.4 17.92 31.42 6.36 3.18 12.22 5.35 18.08 7.69 7.53 2.84 12.22 6.02 12.22 12.53s-4.69 10.2-11.05 10.2c-9.21 0-12.06-7.19-11.72-14.54h-26.46c-1 16.88 5.02 38.44 38.18 38.44 23.27 0 39.85-13.7 39.85-37.1 0-17.21-8.88-27.24-23.95-33.43zM498.595 60c-35.66 0-60.11 26.57-60.11 60.17s23.11 59.83 60.95 59.83 60.62-26.57 60.62-60.33S536.445 60 498.595 60m.67 93.93c-19.26 0-31.48-14.87-31.48-33.93s10.89-33.93 31.31-33.93 31.65 15.04 31.65 33.93-11.05 33.93-31.48 33.93" /></svg>;

export function TursoWordmarkLogo({
  title = "Turso",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TursoWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TursoWordmarkLogo;
