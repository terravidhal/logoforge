/**
 * Opera logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/opera) · Artwork: official-site (trademark).
 * Opera is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OperaIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 100 100" {...props}><path fill="#000" d="M99.805 50.062c0 14.82-6.455 28.145-16.634 37.36-12.786 6.227-24.703 1.868-28.676-.872 12.538-2.74 22.097-18.057 22.097-36.488 0-18.43-9.559-33.748-22.097-36.488 3.973-2.74 15.89-7.098 28.676-.872 10.179 9.216 16.634 22.54 16.634 37.36" /><path fill="#000" d="M33.517 21.793c-5.462 6.476-9.062 16.19-9.31 27.024v2.366c.248 10.834 3.848 20.548 9.31 27.024 7.2 9.34 17.75 15.193 29.668 15.193 7.324 0 14.151-2.242 19.986-6.102C74.357 95.268 62.688 100 49.902 100h-2.358C21.103 98.88 0 76.961 0 50.062 0 22.416 22.344 0 49.902 0h.249c12.661 0 24.206 4.857 33.02 12.702C77.336 8.842 70.509 6.6 63.185 6.6c-11.917 0-22.593 5.978-29.668 15.193" /></svg>;

export function OperaIconLogo({
  title = "Opera",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OperaIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OperaIconLogo;
