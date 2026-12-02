/**
 * GrowthBook logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/growth-book) · Artwork: official-github (MIT).
 * GrowthBook is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GrowthBookIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1396 1479" {...props}><path fill="#029dd1" fillRule="evenodd" d="M454.794 532.009 1391.782 4.777s-88.333 77.707-84.449 245.917c4.14 179.263 84.449 245.917 84.449 245.917l-110.102-50.156-861.902 337.418s-20.925-58.635-21.285-102.824c-.885-109.031 56.301-149.04 56.301-149.04" /><path fill="#0047bd" fillRule="evenodd" d="m255.464 876.673 1023.719-374.472s-88.333 77.707-84.45 245.917c4.139 179.263 84.45 245.917 84.45 245.917l-143.022-55.057-918.854 180.874s-17.817-54.043-18.143-94.138c-.885-109.031 56.3-149.041 56.3-149.041" /><path fill="#4817a1" fillRule="evenodd" d="m56.3 1180.351 1080.123-193.768s-88.334 77.708-84.45 245.917c4.14 179.263 84.45 245.917 84.45 245.917H64.343S.942 1439.882 0 1323.795c-.885-109.031 56.3-143.444 56.3-143.444" /></svg>;

export function GrowthBookIconLogo({
  title = "GrowthBook",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GrowthBookIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GrowthBookIconLogo;
