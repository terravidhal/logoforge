/**
 * Neovim logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/neovim) · Artwork: official-github (other).
 * Neovim is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NeovimIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 602 734" {...props}><defs><linearGradient id="neovim-official-icon-a-official-icon" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stopColor="#16b0ed" stopOpacity={0.8} /><stop offset="100%" stopColor="#0f59b2" stopOpacity={0.837} /></linearGradient><linearGradient id="neovim-official-icon-b-official-icon" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stopColor="#7db643" /><stop offset="100%" stopColor="#367533" /></linearGradient><linearGradient id="neovim-official-icon-c-official-icon" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stopColor="#88c649" stopOpacity={0.8} /><stop offset="100%" stopColor="#439240" stopOpacity={0.84} /></linearGradient></defs><g fill="none" fillRule="evenodd"><path fill="url(#neovim-official-icon-a-official-icon)" d="M0 155.57 155-1v728L0 572.238z" transform="translate(2 3)" /><path fill="url(#neovim-official-icon-b-official-icon)" d="M443.06 156.982 600-1l-3.181 728L442 572.22z" transform="matrix(-1 0 0 1 1044 3)" /><path fill="url(#neovim-official-icon-c-official-icon)" d="M154.986 0 558 615.19 445.225 728 42 114.172z" transform="translate(2 3)" /><path fill="#000" fillOpacity={0.13} d="M157 286.832 156.787 311 33 127.71 44.462 116z" /></g></svg>;

export function NeovimIconLogo({
  title = "Neovim",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NeovimIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NeovimIconLogo;
