/**
 * Odoo logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/odoo) · Artwork: official-site (trademark).
 * Odoo is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OdooIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 50 50" {...props}><g clipPath="url(#odoo-official-icon-a-official-icon)"><path fill="#1ad3bb" fillRule="evenodd" d="M4 38V13L25 0l21 13v25L25 50zm2-1.16V15.295l18 10.286v21.545zm20 10.286V25.58l18-10.286V36.84zM6.943 13.53 25 23.849 43.057 13.53 25 2.353z" clipRule="evenodd" /></g><defs><clipPath id="odoo-official-icon-a-official-icon"><path fill="#fff" d="M0 0h50v50H0z" /></clipPath></defs></svg>;

export function OdooIconLogo({
  title = "Odoo",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OdooIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OdooIconLogo;
