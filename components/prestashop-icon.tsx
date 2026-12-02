/**
 * PrestaShop logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/prestashop) · Artwork: official-site (trademark).
 * PrestaShop is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PrestashopIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" {...props}><g clipPath="url(#prestashop-official-icon-a-official-icon)"><circle cx={8} cy={8} r={8} fill="#fff" /><path fill="#000" d="M4.063 2.25h4.433c3.182 0 4.625 2.208 4.625 4.12 0 1.913-1.443 4.121-4.625 4.121h-1.39v3.321H4.062z" /><path fill="#a4dbe8" d="M7.093 8.102h-.61v-.576h1.824V6.95h-.61v-.583h-.604v-.576h-.61V4.639h.61v-.576h2.429v.576h.61v.576H8.307v.576h.604v.576h.61v.583h.61v1.152h-.61v.576H7.093z" /></g><defs><clipPath id="prestashop-official-icon-a-official-icon"><path fill="#fff" d="M0 0h16v16H0z" /></clipPath></defs></svg>;

export function PrestashopIconLogo({
  title = "PrestaShop",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PrestashopIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PrestashopIconLogo;
