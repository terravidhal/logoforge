/**
 * PlayStation logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/playstation) · Artwork: official-site (trademark).
 * PlayStation is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PlaystationIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" {...props}><path d="M19.999 17.694 29.979.771l10.02 16.904zm3.725-2.127h12.51l-6.255-10.58zm-8.142 23.23L8.58 31.89l-6.983 6.907-1.587-1.57 7.003-6.907L.01 23.413l1.587-1.57L8.58 28.77l7.002-6.927 1.568 1.57-7.003 6.907 7.003 6.947zM.002.77H17.14v16.925H.002zm2.236 14.716h12.666V2.98H2.238zm27.8 5.925a8.91 8.91 0 1 1-9.007 8.908 8.95 8.95 0 0 1 9.007-8.908m0 15.462a6.554 6.554 0 1 0-6.626-6.554 6.576 6.576 0 0 0 6.626 6.554" /></svg>;

export function PlaystationIconLogo({
  title = "PlayStation",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PlaystationIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PlaystationIconLogo;
