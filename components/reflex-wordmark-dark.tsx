/**
 * Reflex logo — Wordmark · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/reflex) · Artwork: official-github (Apache-2.0).
 * Reflex is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ReflexWordmarkDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 56 12" {...props}><path fill="#fff" d="M0 11.6V.4h8.96v4.48H6.72V2.64H2.24v2.24h4.48v2.24H2.24v4.48zm6.72 0V7.12h2.24v4.48zm4.48 0V.4h6.72v2.24h-4.48v2.24h4.48v2.24h-4.48v2.24h4.48v2.24zm8.96 0V.4h6.72v2.24H22.4v2.24h4.48v2.24H22.4v4.48zm8.96 0V.4h2.24v8.96h4.48v2.24zm8.96 0V.4h6.72v2.24h-4.48v2.24h4.48v2.24h-4.48v2.24h4.48v2.24zm8.96-6.72V.4h2.24v4.48zm6.72 0V.4H56v4.48zm-4.48 2.24V4.88h4.48v2.24zm-2.24 4.48V7.12h2.24v4.48zm6.72 0V7.12H56v4.48z" /></svg>;

export function ReflexWordmarkDarkLogo({
  title = "Reflex",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ReflexWordmarkDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ReflexWordmarkDarkLogo;
