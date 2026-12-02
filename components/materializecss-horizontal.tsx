/**
 * Materialize logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/materializecss) · Artwork: official-github (MIT).
 * Materialize is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MaterializecssHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" xmlSpace="preserve" viewBox="0 0 177.003 88.002" {...props}><clipPath id="materializecss-official-lockup-horizontal-a-official-lockup-horizontal" /><g fill="none" stroke="#000" strokeMiterlimit={10} strokeWidth={0.25} clipPath="url(#materializecss-official-lockup-horizontal-a-official-lockup-horizontal)"><path d="M-581.333-65.502V4.5v-70.002m0 74.502v70.002V9m0 74.502v70.002-70.002" /></g><defs><path id="materializecss-official-lockup-horizontal-b-official-lockup-horizontal" d="M-581.333 88.002V0h1426v88.002z" /></defs><clipPath id="materializecss-official-lockup-horizontal-c-official-lockup-horizontal"><use xlinkHref="#materializecss-official-lockup-horizontal-b-official-lockup-horizontal" overflow="visible" /></clipPath><g clipPath="url(#materializecss-official-lockup-horizontal-c-official-lockup-horizontal)"><path fill="#eb7077" d="M151.533 47.164h25.47c-8.92 3-11.7 8.87-13.29 25.73-1.13 12.02-6.64 15.11-6.64 15.11-4.13 0-8.19-17.42-11.7-35.82 1.52-2.92 3.45-4.57 6.16-5.02" /><path fill="#eb7077" d="M157.073 88.004h-25.47c4.53 0 7.66-8.65 9.48-19.59 1.23-7.37 2.46-12.73 4.29-16.23 3.51 18.4 7.57 35.82 11.7 35.82" /><path fill="#f6a2ad" d="M145.373 52.184c-1.83 3.5-3.06 8.86-4.29 16.23-1.82 10.94-4.95 19.59-9.48 19.59-4.92-1.09-8.69-19.55-13.89-47.61-.16-.87-.32-1.74-.49-2.61 3.86-20.33 7.95-37.78 12.07-37.78h1.34c4.91 1.08 8.68 19.55 13.88 47.6.28 1.53.57 3.06.86 4.58" /><path fill="#eb7077" d="M105.153.004h24.14c-4.12 0-8.21 17.45-12.07 37.78-3.59-19.1-7.79-37.78-12.07-37.78" /><path fill="#eb7077" d="M117.223 37.784c-.38 2.05-.77 4.13-1.15 6.22-5.79 31.61-9.25 43.12-13.22 44-4.48 0-8.87-20.42-12.57-40.4l-.18-.96c.17-.88.33-1.76.49-2.65 5.79-31.6 9.25-43.12 13.22-43.99h1.34c4.28 0 8.48 18.68 12.07 37.78" /><path fill="#eb7077" d="M102.853 88.004h-25.48c4.36 0 8.69-19.54 12.73-41.36l.18.96c3.7 19.98 8.09 40.4 12.57 40.4" /><path fill="#f6a2ad" d="M90.103 46.644c-4.04 21.82-8.37 41.36-12.73 41.36-4.91-1.09-8.69-19.55-13.88-47.61-.16-.88-.33-1.75-.49-2.63 3.86-20.32 7.95-37.76 12.06-37.76h1.34c4.85 1.07 8.6 19.13 13.7 46.64" /><path fill="#eb7077" d="M50.933.004h24.13c-4.11 0-8.2 17.44-12.06 37.76-3.6-19.09-7.8-37.76-12.07-37.76" /><path fill="#eb7077" d="M63.003 37.764c-.39 2.05-.78 4.14-1.16 6.24-5.79 31.61-9.25 43.12-13.22 44-4.48 0-2.74-.84-5.56-13.4-2.85-12.69-5.04-20.23-7.91-24.1.41-2.14.82-4.32 1.22-6.51 5.79-31.6 9.25-43.12 13.22-43.99h1.34c4.27 0 8.47 18.67 12.07 37.76" /><path fill="#eb7077" d="M48.623 88.004h-25.48c4.1 0 8.18-17.29 12.01-37.5 2.87 3.87 5.06 11.41 7.91 24.1 2.82 12.56 1.08 13.4 5.56 13.4" /><path fill="#f6a2ad" d="M35.153 50.504c-3.83 20.21-7.91 37.5-12.01 37.5-.48-.59-3.31 0-5.91-15.62-2.39-14.4-6.57-23.39-13.4-25.22h25.48c2.34.1 4.2 1.12 5.84 3.34" /></g><path fill="none" stroke="#000" strokeMiterlimit={10} d="m126 234.167.667 1.5" /></svg>;

export function MaterializecssHorizontalLogo({
  title = "Materialize",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MaterializecssHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MaterializecssHorizontalLogo;
