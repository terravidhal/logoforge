/**
 * Builder logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/builder-io) · Artwork: official-site (trademark).
 * Builder is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BuilderIoIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 116 130" {...props}><path fill="#fff" d="M115.14 39c0-21.64-17.56-39-39-39H10.27C4.58 0 0 4.62 0 10.27 0 20.79 22.29 28.78 22.29 65S0 109.21 0 119.73C0 125.38 4.58 130 10.27 130h65.87c21.44 0 39-17.36 39-39 0-15.9-9.55-25.59-9.93-26 .37-.41 9.93-10.1 9.93-26M13.58 11.15h62.56c7.44 0 14.44 2.9 19.7 8.16S104 31.57 104 39.01s-2.74 14-7.62 19.15L13.59 11.15zm82.25 99.55c-5.26 5.26-12.26 8.16-19.7 8.16H13.57l82.79-47.01A27.75 27.75 0 0 1 103.98 91c0 7.2-2.9 14.44-8.16 19.7zM25.7 99.16c.66-1.38 7.72-15.08 7.72-34.16s-7.06-32.78-7.72-34.16L85.86 65z" /></svg>;

export function BuilderIoIconDarkLogo({
  title = "Builder",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BuilderIoIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BuilderIoIconDarkLogo;
