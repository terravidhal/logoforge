/**
 * AMP logo — Lockup vertical (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/amp) · Artwork: official-site (trademark).
 * AMP is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AmpVerticalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 149" {...props}><g fill="none" fillRule="evenodd"><path fill="#fff" d="M18.139 44.86c0 22.452 18.117 40.654 40.465 40.654 22.35 0 40.465-18.202 40.465-40.654S80.953 4.206 58.604 4.206c-22.348 0-40.465 18.201-40.465 40.654" /><path fill="#005af0" d="M55.183 72.069H51.79l3.355-20.407-10.39.015-.145.003a1.7 1.7 0 0 1-1.695-1.702c0-.404.375-1.087.375-1.087L61.96 17.61l3.45.014-3.44 20.438 10.444-.012.166-.003c.935 0 1.693.762 1.693 1.703 0 .38-.148.716-.36 1zm-41.23-27.21c0 24.776 19.991 44.86 44.651 44.86s44.651-20.084 44.651-44.86C103.255 20.086 83.265 0 58.605 0S13.952 20.085 13.952 44.86m12.249 97.002H12.002l-2.357 6.945H0l13.878-37.79h10.555l13.878 37.79h-9.752zm-2.357-6.998-4.715-13.996-4.77 13.996zm60.6-23.847v37.79h-9.162v-23.632l-8.145 23.632h-7.93L51.01 125.12v23.686h-9.162v-37.79h11.199L63.28 137.34l10.02-26.324zm15.485 24.44v13.35h-9.162v-38.06h14.842q6.75 0 10.288 3.365 3.536 3.365 3.536 9.07 0 3.554-1.58 6.326-1.58 2.773-4.69 4.36-3.106 1.589-7.554 1.588zm4.662-7.376q5.52 0 5.519-4.898 0-5.007-5.52-5.007h-4.66v9.905z" /></g></svg>;

export function AmpVerticalLogo({
  title = "AMP",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AmpVerticalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AmpVerticalLogo;
