/**
 * Bamboo logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/bamboo) · Artwork: official-site (trademark).
 * Bamboo is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BambooIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 48 48" {...props}><g clipPath="url(#bamboo-official-icon-dark-a-official-icon-dark)"><path fill="#fff" fillRule="evenodd" d="M37.255 15.496 25.737 25.38v-.001c-.675.58-1.72.1-1.72-.79V4.82c0-.89 1.045-1.37 1.72-.79l11.518 9.885a1.04 1.04 0 0 1 0 1.58m-5.682 10.137h7.993c.604 0 1.083.514 1.043 1.117-.53 7.908-6.645 14.303-14.431 15.319l-2.161-9.886v10.04c-8.435 0-15.407-6.303-16.471-14.433l9.907-2.156c0 3.61 2.945 6.548 6.564 6.548a6.57 6.57 0 0 0 6.504-5.661c.07-.516.532-.888 1.052-.888m-24.185 0v-.158c.078-8.345 6.369-15.221 14.467-16.277l2.16 9.886c-3.618 0-6.563 2.936-6.563 6.549z" clipRule="evenodd" /></g><defs><clipPath id="bamboo-official-icon-dark-a-official-icon-dark"><path fill="#fff" d="M0 0h48v48H0z" /></clipPath></defs></svg>;

export function BambooIconDarkLogo({
  title = "Bamboo",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BambooIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BambooIconDarkLogo;
