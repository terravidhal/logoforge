/**
 * Sentry logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/sentry) · Artwork: official-github (trademark).
 * Sentry is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SentryIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 54 50" {...props}><path fill="#1f1633" d="M30 10.128a3.503 3.503 0 0 0-6 0l-4.935 8.452a24.16 24.16 0 0 1 13.312 19.995h-3.465a20.76 20.76 0 0 0-11.594-17.04l-4.568 7.898a11.94 11.94 0 0 1 6.922 9.127h-7.957a.57.57 0 0 1-.465-.833l2.205-3.75a8 8 0 0 0-2.52-1.424l-2.183 3.75a3.405 3.405 0 0 0 1.268 4.68c.518.291 1.1.446 1.695.45h10.898a14.55 14.55 0 0 0-6-12.983l1.732-3a17.9 17.9 0 0 1 7.725 15.982h9.233a26.91 26.91 0 0 0-12.308-23.85l3.502-6a.577.577 0 0 1 .788-.202c.398.217 15.217 26.078 15.495 26.377a.57.57 0 0 1-.51.848H38.7q.068 1.433 0 2.858h3.585a3.443 3.443 0 0 0 3-5.168z" /></svg>;

export function SentryIconLogo({
  title = "Sentry",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SentryIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SentryIconLogo;
