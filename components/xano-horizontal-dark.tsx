/**
 * Xano logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/xano) · Artwork: official-site (trademark).
 * Xano is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const XanoHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 81 19" {...props}><g fill="#fefefe" clipPath="url(#xano-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark)"><path d="M35.372 1.493a3 3 0 0 0-.778-.9A2.08 2.08 0 0 0 33.31.187a2.13 2.13 0 0 0-1.283.4c-.322.242-.59.547-.79.896L23.552 14.21l3.26 3.103L33.207 6.54l2.733 4.56h-4.085l-1.853 3.184 7.84.016 2.194 3.653h5.311zM54.915.274v10.482l-9.883-9.739a3 3 0 0 0-.833-.602 2.3 2.3 0 0 0-.946-.208 2.15 2.15 0 0 0-1.675.732 2.6 2.6 0 0 0-.584 1.75v6.616l4.324 7.188V7.49l9.84 9.828c.556.551 1.182.831 1.864.831a2.11 2.11 0 0 0 1.627-.718c.391-.445.59-1.04.59-1.767V.274zM80.368 5.55a7.9 7.9 0 0 0-1.793-2.741 7.9 7.9 0 0 0-2.76-1.78A9.5 9.5 0 0 0 72.326.4h-3.895a9.3 9.3 0 0 0-3.4.615 8.2 8.2 0 0 0-2.742 1.758 7.9 7.9 0 0 0-1.82 2.743 9.3 9.3 0 0 0-.648 3.498 9.6 9.6 0 0 0 .64 3.517 8.6 8.6 0 0 0 1.805 2.842 8.5 8.5 0 0 0 2.74 1.893 8.5 8.5 0 0 0 3.43.693h3.893a8.5 8.5 0 0 0 4.88-1.45 8.4 8.4 0 0 0 3.15-3.975A9.6 9.6 0 0 0 81 9.02a9.3 9.3 0 0 0-.63-3.47m-8.04 7.979h-3.897a4.2 4.2 0 0 1-1.664-.327 3.9 3.9 0 0 1-1.304-.896 4.1 4.1 0 0 1-.862-1.381 4.9 4.9 0 0 1-.319-1.781 4.8 4.8 0 0 1 .316-1.776 4.1 4.1 0 0 1 .86-1.348c.37-.378.812-.677 1.301-.88a4.3 4.3 0 0 1 1.671-.308h3.898a4.4 4.4 0 0 1 1.708.321c.501.199.955.5 1.332.884s.67.842.857 1.345c.217.564.325 1.163.319 1.767a4.9 4.9 0 0 1-.319 1.78 4.1 4.1 0 0 1-.869 1.375 4 4 0 0 1-1.328.9 4.3 4.3 0 0 1-1.7.325M17.611 8.668 26.406.404h-7.73l-4.93 4.633 3.836 3.603zm-.029 1.049-3.836 3.605 4.93 4.631h7.73L17.61 9.69zM7.73.404H0L9.337 9.18 0 17.953h7.73l9.34-8.774z" /></g><defs><clipPath id="xano-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark"><path fill="#fff" d="M0 .186h81v18H0z" /></clipPath></defs></svg>;

export function XanoHorizontalDarkLogo({
  title = "Xano",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <XanoHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default XanoHorizontalDarkLogo;
