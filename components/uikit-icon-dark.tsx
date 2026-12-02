/**
 * UIkit logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/uikit) · Artwork: official-site (MIT).
 * UIkit is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const UikitIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 168 155" {...props}><path fill="#fff" d="M117.4 33.3 93.3 47.9l27.8 15.8v41.5L83.8 126l-36.7-20.8V73L23 60.7v58.9l59.9 35.2 62.1-35.2V49.2Zm-11.2-5.8L82.9 14 58.6 29.1l23.6 13Z" /></svg>;

export function UikitIconDarkLogo({
  title = "UIkit",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <UikitIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default UikitIconDarkLogo;
