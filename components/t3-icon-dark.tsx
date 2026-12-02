/**
 * T3 logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/t3) · Artwork: official-site (trademark).
 * T3 is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const T3IconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 258 199" {...props}><path fill="#e2e8f0" fillRule="evenodd" d="M165.735 25.07 188.947.972H.466V25.07z" clipRule="evenodd" /><path fill="#e2e8f0" d="m163.981 96.324 90.041-92.64-32.816-.001-75.589 77.078zm69.677 35.094c0 23.657-19.178 42.836-42.835 42.836-19.108 0-35.31-12.516-40.823-29.815l-3.375-10.591-19.296 19.295 1.763 4.193c10.123 24.085 33.942 41.018 61.731 41.018 36.968 0 66.936-29.968 66.936-66.936 0-24.481-13.36-45.678-32.803-57.327l-4.561-2.733-17.668 17.895 8.061 4.255c13.615 7.188 22.87 21.473 22.87 37.91" /><path fill="#e2e8f0" fillRule="evenodd" d="M88.263 192.669V45.646H64.165v147.023z" clipRule="evenodd" /></svg>;

export function T3IconDarkLogo({
  title = "T3",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <T3IconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default T3IconDarkLogo;
