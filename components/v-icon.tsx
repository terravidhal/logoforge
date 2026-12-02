/**
 * V logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/v) · Artwork: official-github (MIT).
 * V is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 500 500" {...props}><path fill="#536b8a" d="M323.509 471.167 480.202 32.185c2.655-7.445-1.531-12.873-9.349-12.114L347.629 32.03c-7.816.759-16.259 7.44-18.841 14.911L183.753 466.465c-2.583 7.47 1.693 13.535 9.546 13.535h119.938c3.925 0 8.192-3.02 9.52-6.744l.746-2.089z" /><path fill="#5d87be" d="m30.055 20.07 122.11 11.959c7.745.76 16.122 7.438 18.692 14.905l146.766 426.302c1.284 3.735-.83 6.764-4.721 6.764H193.294c-7.781 0-16.239-6.044-18.871-13.489L20.791 32.185c-2.633-7.445 1.518-12.874 9.264-12.114z" /></svg>;

export function VIconLogo({
  title = "V",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VIconLogo;
