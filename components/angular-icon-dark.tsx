/**
 * Angular logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/angular) · Artwork: official-site (other).
 * Angular is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AngularIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 960 960" {...props}><path d="m562.6 109.8 241.5 519.7 25.1-396.4zm62.3 546.1H334.3l-37.1 89.9 182.4 104 182.4-104zM384.1 539.3h191.1L479.6 307zm12.5-429.5L130 233.1l25.1 396.4z" style={{
    fill: "#fff"
  }} /></svg>;

export function AngularIconDarkLogo({
  title = "Angular",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AngularIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AngularIconDarkLogo;
