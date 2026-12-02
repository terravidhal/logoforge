/**
 * Algorand logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/algorand) · Artwork: official-site (trademark).
 * Algorand is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AlgorandIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="-4.317 -4.317 46.043 46.043" {...props}><style>{"@media (prefers-color-scheme:dark){path{fill:#fff}}"}</style><path d="M37.34 37.406h-5.82L27.699 23.28l-8.184 14.126h-6.53l12.627-21.87-2.046-7.63L6.53 37.415H0L21.6 0h5.747l2.478 9.325h5.902l-4.01 7.002z" style={{
    fill: "#001324"
  }} /></svg>;

export function AlgorandIconLogo({
  title = "Algorand",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AlgorandIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AlgorandIconLogo;
