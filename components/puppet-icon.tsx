/**
 * Puppet logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/puppet) · Artwork: official-site (trademark).
 * Puppet is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PuppetIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg style={{
  marginTop: "-10px"
}} viewBox="0 0 176.53 144.22" {...props}><g fill="#4c00ff"><path d="m122.2 50.37-16.76 9.68 4.24 2.45c5.01 2.89 5.55 7.69 5.55 9.62s-.54 6.73-5.55 9.62l-75.84 43.79c-5.01 2.89-9.44.96-11.11 0s-5.55-3.83-5.55-9.62V28.32c0-5.79 3.88-8.66 5.55-9.62s6.09-2.89 11.11 0l20.09 11.6 17.17-9.91L42.42 3.83c-8.86-5.11-19.43-5.11-28.28 0C5.29 8.95 0 18.1 0 28.32v87.58c0 10.22 5.29 19.38 14.14 24.49 4.43 2.56 9.28 3.83 14.14 3.83s9.71-1.28 14.14-3.83l75.84-43.79c8.85-5.11 14.14-14.27 14.14-24.49 0-8.6-3.75-16.43-10.2-21.74" /><path d="m54.33 93.86 16.76-9.68-4.24-2.45c-5.01-2.89-5.55-7.69-5.55-9.62s.54-6.73 5.55-9.62l75.84-43.79c5.01-2.89 9.44-.96 11.11 0s5.55 3.83 5.55 9.62v87.58c0 5.79-3.88 8.66-5.55 9.62s-6.09 2.89-11.11 0l-20.09-11.6-17.17 9.91 28.68 16.56c8.85 5.11 19.43 5.11 28.28 0s14.14-14.27 14.14-24.49V28.32c0-10.22-5.29-19.38-14.14-24.49C157.96 1.27 153.11 0 148.25 0s-9.71 1.28-14.14 3.83L58.27 47.62c-8.85 5.11-14.14 14.27-14.14 24.49 0 8.6 3.75 16.43 10.2 21.74Z" /></g></svg>;

export function PuppetIconLogo({
  title = "Puppet",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PuppetIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PuppetIconLogo;
