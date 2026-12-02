/**
 * Perl logo — Wordmark · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/perl) · Artwork: official-site (trademark).
 * Perl is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PerlWordmarkDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 75" {...props}><path fill="#f8fafc" fillRule="evenodd" d="M32.49 29.566q0 3.29-1.22 5.544-1.22 2.255-3.29 3.634-2.068 1.38-4.774 2.017a24.5 24.5 0 0 1-5.624.636h-4.51v14.166H4V18h13.794q3.077 0 5.757.61t4.669 1.963 3.13 3.555 1.14 5.438m-9.072.053q0-1.327-.53-2.175a3.7 3.7 0 0 0-1.433-1.327 6.2 6.2 0 0 0-2.043-.636q-1.14-.16-2.36-.16h-3.98v8.86h3.82q1.275 0 2.44-.211a6.6 6.6 0 0 0 2.097-.743 4 4 0 0 0 1.459-1.406q.53-.876.53-2.202m28.865 9.71q0-2.07-1.3-3.556-1.3-1.485-3.9-1.485-1.273 0-2.334.398a6 6 0 0 0-1.857 1.087q-.795.69-1.273 1.619a4.7 4.7 0 0 0-.53 1.936zm8.011 3.342v1.06q0 .53-.053 1.009H41.088q.106 1.113.663 2.016a5.7 5.7 0 0 0 1.433 1.565 7 7 0 0 0 1.963 1.034 7 7 0 0 0 2.255.372q2.07 0 3.501-.77 1.433-.769 2.335-1.989l6.048 3.82q-1.857 2.706-4.907 4.165-3.051 1.459-7.083 1.459-2.972 0-5.624-.929-2.653-.928-4.642-2.706-1.99-1.776-3.13-4.377-1.141-2.599-1.141-5.942 0-3.236 1.114-5.862t3.024-4.457 4.51-2.838 5.623-1.008q2.919 0 5.359.981 2.44.982 4.191 2.839t2.733 4.51.981 6.048m22.782-6.42a7 7 0 0 0-1.14-.212 12 12 0 0 0-1.088-.053q-1.75 0-2.945.636-1.194.638-1.91 1.539a5.8 5.8 0 0 0-1.034 1.963q-.319 1.06-.319 1.857v13.582h-8.7V29.142h8.382v3.82h.106a8.6 8.6 0 0 1 2.865-3.29Q79.15 28.4 81.591 28.4q.53 0 1.034.053t.823.159zm6.16 19.312V18h8.807v37.563z" /></svg>;

export function PerlWordmarkDarkLogo({
  title = "Perl",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PerlWordmarkDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PerlWordmarkDarkLogo;
