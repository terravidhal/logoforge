/**
 * Google Play logo — Icon · mono (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/googleplay) · Artwork: official-site (trademark).
 * Google Play is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GoogleplayIconMonoLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 21 23" {...props}><path fill="#5f6368" d="M3.659 22.555q-1.35 0-2.275-.925t-.925-2.25V3.755q0-1.35.925-2.275T3.659.555q.45 0 .875.125.425.1.8.325l13.475 7.75q.776.425 1.2 1.175.45.75.45 1.625a3 3 0 0 1-.475 1.625q-.45.75-1.225 1.2L5.284 22.105q-.375.224-.8.35-.4.1-.825.1m.675-2.1 8.325-4.825-1.975-1.975a.96.96 0 0 0-.7-.3q-.4 0-.7.3L2.759 20.18q.275.324.7.425.45.099.875-.15m3.6-8.15q.3-.3.3-.7t-.3-.7L2.459 5.43v12.35zm6.475 2.35 3.35-1.95q.325-.2.5-.5.2-.3.2-.65t-.2-.625q-.2-.3-.5-.5l-3.325-1.925-2.375 2.375q-.3.3-.3.725 0 .4.3.7zm-3.7-5.125 2.025-2.025-8.4-4.875a1.14 1.14 0 0 0-.9-.125q-.45.099-.725.45L9.284 9.53q.3.3.7.3.425 0 .725-.3" /></svg>;

export function GoogleplayIconMonoLogo({
  title = "Google Play",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GoogleplayIconMonoLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GoogleplayIconMonoLogo;
