/**
 * AdonisJS logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/adonisjs) · Artwork: official-site (trademark).
 * AdonisJS is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AdonisjsIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 40 40" {...props}><g clipPath="url(#adonisjs-official-icon-dark-a-official-icon-dark)"><path fill="#fff" fillRule="evenodd" d="M0 20c0 16.13 3.87 20 20 20s20-3.87 20-20S36.13 0 20 0 0 3.87 0 20m8.065 4.155 6.273-14.257c1.06-2.403 3.096-3.707 5.662-3.707s4.603 1.304 5.662 3.707l6.273 14.257c.285.692.53 1.588.53 2.362 0 3.544-2.485 6.029-6.03 6.029-1.206 0-2.165-.308-3.135-.62-.995-.32-2.001-.643-3.3-.643-1.284 0-2.315.326-3.329.647-.98.31-1.945.616-3.107.616-3.544 0-6.028-2.485-6.028-6.029 0-.774.244-1.67.53-2.362M20 12.383l-6.191 14.012c1.833-.855 3.95-1.263 6.191-1.263 2.159 0 4.358.408 6.11 1.263z" clipRule="evenodd" /></g><defs><clipPath id="adonisjs-official-icon-dark-a-official-icon-dark"><path fill="#fff" d="M0 0h40v40H0z" /></clipPath></defs></svg>;

export function AdonisjsIconDarkLogo({
  title = "AdonisJS",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AdonisjsIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AdonisjsIconDarkLogo;
