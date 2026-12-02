/**
 * Squarespace logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/squarespace) · Artwork: official-site (trademark).
 * Squarespace is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SquarespaceIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" className="squarespace-official-icon-dark-global-navigation__logo squarespace-official-icon-dark-global-navigation__logo--mobile" viewBox="0 0 29 24" {...props}><path fill="#fff" fillRule="evenodd" d="m16.777 4.96 1.426 1.463-.002.002-9.143 9.392a5.2 5.2 0 0 1-3.753 1.595 5.2 5.2 0 0 1-3.753-1.595c-2.07-2.127-2.07-5.585 0-7.712L9.44 0l1.426 1.463-7.89 8.105c-1.282 1.318-1.282 3.464 0 4.784a3.233 3.233 0 0 0 4.657 0zm-1.65-1.661-9.1 9.406-1.418-1.466 9.101-9.406A5.16 5.16 0 0 1 17.445.235c1.412 0 2.74.567 3.735 1.598l.71.731-1.42 1.466-.71-.731a3.2 3.2 0 0 0-2.315-.991c-.878 0-1.7.35-2.318.99m12.121 4.884a5.2 5.2 0 0 0-3.753-1.595 5.2 5.2 0 0 0-3.753 1.595L10.6 17.575l1.423 1.463 9.143-9.392a3.235 3.235 0 0 1 4.656 0c.62.638.963 1.487.963 2.393s-.34 1.755-.963 2.393l-7.889 8.105L19.36 24l7.89-8.105c2.068-2.127 2.068-5.585 0-7.712m-4.473 3.111.001-.001zm0 0-9.1 9.405a3.207 3.207 0 0 1-4.635 0l-.71-.732-1.42 1.466.71.732a5.16 5.16 0 0 0 3.735 1.597c1.413 0 2.74-.567 3.735-1.597l9.1-9.406z" clipRule="evenodd" /></svg>;

export function SquarespaceIconDarkLogo({
  title = "Squarespace",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SquarespaceIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SquarespaceIconDarkLogo;
