/**
 * TYPO3 logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/typo3) · Artwork: official-site (trademark).
 * TYPO3 is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const Typo3HorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150.17 40.08" {...props}><path d="M29.74 27.38c-.54.16-1.11.25-1.68.24-5 0-12.45-17.64-12.45-23.5 0-2.17.51-2.89 1.23-3.5-6.17.72-13.58 3-16 5.86A5.8 5.8 0 0 0 0 9.78c0 9.16 9.79 30 16.69 30 3.19 0 8.57-5.25 13-12.35M26.52 0c6.38 0 12.77 1 12.77 4.63 0 7.31-4.64 16.16-7 16.16-4.22 0-9.47-11.73-9.47-17.6 0-2.68 1-3.19 3.71-3.19" style={{
    fill: "#ff8700"
  }} /><path d="M60.68 12.95v26.83h-3.74V12.95h-6.62V9.68h17v3.27zm19.7 12.86v14h-3.87v-14l-7.7-16.13h4.13l5.67 12.51 5.68-12.51h3.88zm19.69 2.62h-3.61v11.35h-3.74V9.68s3.69-.3 7.26-.3c6.54 0 8.43 4 8.43 9.33 0 6.57-2.24 9.72-8.34 9.72m.43-15.95c-1.34 0-2.67.08-4 .25v12.55h4c2.41 0 4.08-1.59 4.08-6.28 0-4.29-1.03-6.52-4.08-6.52m21.84 27.6c-7.09 0-9-5.16-9-15.69s1.89-15 9-15 9 4.9 9 15c0 10.53-1.9 15.69-9 15.69m0-27.56c-3.87 0-5.16 2.62-5.16 12.08s1.29 12.34 5.16 12.34 5.16-3.09 5.16-12.34-1.33-12.08-5.16-12.08m20.56 27.56c-1.9-.08-3.78-.33-5.64-.73v-3.23c1.84.39 3.71.62 5.59.69 2.2 0 3.62-1.8 3.62-5.11 0-4-.65-6-3.7-6h-3.53v-3.12h3.1c3.48 0 3.65-3.57 3.65-5.29 0-3.4-1.07-4.77-3.22-4.77-1.78.07-3.55.32-5.29.73v-3.14c1.7-.42 3.45-.66 5.2-.73 4.43 0 7 1.89 7 8.3 0 2.92-.9 5.5-3.27 6.23 2.76.37 3.76 3.14 3.76 7.37 0 6.39-2.5 8.8-7.27 8.8" /></svg>;

export function Typo3HorizontalLogo({
  title = "TYPO3",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <Typo3HorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default Typo3HorizontalLogo;
