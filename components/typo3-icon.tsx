/**
 * TYPO3 logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/typo3) · Artwork: official-site (trademark).
 * TYPO3 is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const Typo3IconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" aria-label="TYPO3" viewBox="-1.245 -1 41.78 41.78" {...props}><path d="M29.74 27.38c-.54.16-1.11.25-1.68.24-5 0-12.45-17.64-12.45-23.5 0-2.17.51-2.89 1.23-3.5-6.17.72-13.58 3-16 5.86A5.8 5.8 0 0 0 0 9.78c0 9.16 9.79 30 16.69 30 3.19 0 8.57-5.25 13-12.35M26.52 0c6.38 0 12.77 1 12.77 4.63 0 7.31-4.64 16.16-7 16.16-4.22 0-9.47-11.73-9.47-17.6 0-2.68 1-3.19 3.71-3.19" style={{
    fill: "#ff8700"
  }} /></svg>;

export function Typo3IconLogo({
  title = "TYPO3",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <Typo3IconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default Typo3IconLogo;
