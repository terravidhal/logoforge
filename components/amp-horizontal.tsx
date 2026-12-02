/**
 * AMP logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/amp) · Artwork: official-site (trademark).
 * AMP is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AmpHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 234 90" {...props}><g fill="none" fillRule="evenodd"><path fill="#fff" d="M4.196 45c0 22.523 18.162 40.781 40.566 40.781S85.327 67.523 85.327 45 67.167 4.219 44.762 4.219 4.196 22.477 4.196 45" /><path fill="#005af0" d="M41.333 72.294H37.93l3.363-20.47-10.416.015-.145.002a1.704 1.704 0 0 1-1.699-1.707c0-.405.376-1.09.376-1.09l18.715-31.379 3.46.014-3.449 20.502 10.47-.012.166-.003c.938 0 1.698.764 1.698 1.708 0 .382-.148.718-.361 1.003zM0 45c0 24.853 20.04 45 44.762 45s44.762-20.147 44.762-45S69.484 0 44.762 0 0 20.147 0 45m140.466 14.034h-14.234L123.868 66H114.2l13.912-37.908h10.581L152.605 66h-9.776zm-2.364-7.02-4.726-14.04-4.781 14.04zm60.751-23.922V66h-9.185V42.294L181.504 66h-7.95l-8.218-23.76V66h-9.186V28.092h11.227l10.26 26.406 10.044-26.406zm15.524 24.516V66h-9.185V27.822h14.878q6.768 0 10.314 3.375 3.545 3.375 3.545 9.099 0 3.564-1.585 6.345t-4.7 4.374-7.574 1.593zm4.673-7.398q5.532 0 5.532-4.914 0-5.022-5.532-5.022h-4.673v9.936z" /></g></svg>;

export function AmpHorizontalLogo({
  title = "AMP",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AmpHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AmpHorizontalLogo;
