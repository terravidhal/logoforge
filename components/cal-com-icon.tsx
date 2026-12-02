/**
 * Cal.com logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/cal-com) · Artwork: official-site (trademark).
 * Cal.com is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CalComIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 400 400" {...props}><rect width={400} height={400} fill="#242424" rx={31.363} /><path fill="#fff" d="M129.554 265.729c-36.966 0-64.868-28.791-64.868-64.336 0-35.722 26.48-64.691 64.868-64.691 20.261 0 34.301 6.22 45.497 19.549l-17.594 15.285c-7.465-7.82-16.706-11.73-27.903-11.73-23.992 0-39.099 18.838-39.099 41.587s15.107 41.232 39.632 41.232c12.086 0 21.15-4.088 28.436-12.085l18.128 15.461c-9.419 11.375-25.415 19.728-47.097 19.728" /><path fill="#fff" d="M221.937 265.729c-25.415 0-45.675-21.505-45.675-48.163 0-26.659 20.26-48.519 45.675-48.519 15.995 0 24.348 6.576 29.324 16.529v-14.574h23.815v92.416h-23.282v-15.106c-4.976 10.485-13.329 17.417-29.857 17.417m-21.682-48.341c0 14.04 10.308 26.658 25.592 26.658 15.817 0 25.947-12.085 25.947-26.48 0-14.396-10.13-26.836-25.947-26.836-15.284 0-25.592 12.263-25.592 26.658m89.076 46.03V133.681h23.993v129.737z" /></svg>;

export function CalComIconLogo({
  title = "Cal.com",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CalComIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CalComIconLogo;
