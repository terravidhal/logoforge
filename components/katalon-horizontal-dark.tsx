/**
 * Katalon logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/katalon) · Artwork: official-site (trademark).
 * Katalon is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KatalonHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 377 108" {...props}><g clipPath="url(#katalon-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark)"><path fill="#fff" d="m113.6 45.77 23.93-31.05h12.21l-19.57 25.23 19.81 33.88h-11.97l-14.64-25.15-9.78 12.53v12.61h-10.35v-59.1h10.35v31.05zm39.71 16.66c0-7.36 5.34-11.97 14.8-12.7l11.97-.89v-.89c0-5.42-3.23-7.6-8.25-7.6-5.82 0-9.06 2.43-9.06 6.63h-8.41c0-8.65 7.12-14.31 17.95-14.31s17.38 5.82 17.38 16.9v24.26h-8.65l-.73-5.9c-1.7 4.12-7.12 6.95-13.34 6.95-8.49 0-13.67-4.93-13.67-12.45zm26.85-4.77v-2.1l-8.33.65c-6.15.57-8.49 2.59-8.49 5.82 0 3.64 2.43 5.42 6.87 5.42 6.06 0 9.95-3.64 9.95-9.78zm22.39 16.17v-31.7h-7.68v-8.25h7.68V21.43h9.86v12.45h7.76v8.25h-7.76v31.7zm21.76-11.4c0-7.36 5.34-11.97 14.8-12.7l11.97-.89v-.89c0-5.42-3.23-7.6-8.25-7.6-5.82 0-9.06 2.43-9.06 6.63h-8.41c0-8.65 7.12-14.31 17.95-14.31s17.38 5.82 17.38 16.9v24.26h-8.65l-.73-5.9c-1.7 4.12-7.12 6.95-13.34 6.95-8.49 0-13.67-4.93-13.67-12.45zm26.85-4.77v-2.1l-8.33.65c-6.15.57-8.49 2.59-8.49 5.82 0 3.64 2.43 5.42 6.87 5.42 6.06 0 9.95-3.64 9.95-9.78zm19.4 16.17V13.67h9.78v60.16zm39.14-41.07c12.37 0 21.35 8.57 21.35 21.02S322.07 74.8 309.7 74.8s-21.35-8.57-21.35-21.02 8.98-21.02 21.35-21.02m0 33.23c6.79 0 11.48-4.93 11.48-12.21s-4.69-12.21-11.48-12.21-11.48 4.93-11.48 12.21 4.69 12.21 11.48 12.21m29.19 7.84V33.89h9.14l.81 5.18c2.51-4.04 7.36-6.39 12.78-6.39 10.03 0 15.2 6.23 15.2 16.58v24.58h-9.86V51.6c0-6.71-3.32-9.95-8.41-9.95-6.06 0-9.78 4.2-9.78 10.67v21.51z" /><path fill="#19d89f" d="M59.04 59.03H29.52v29.52h29.52z" /><path fill="#fff" d="M29.52 0 0 29.52v29.52h29.52l29.51-29.52V0z" /></g><defs><clipPath id="katalon-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark"><path fill="#fff" d="M0 0h376.81v88.55H0z" /></clipPath></defs></svg>;

export function KatalonHorizontalDarkLogo({
  title = "Katalon",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KatalonHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KatalonHorizontalDarkLogo;
