/**
 * Retool logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/retool) · Artwork: official-site (trademark).
 * Retool is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RetoolIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128" {...props}><g clipPath="url(#retool-official-icon-a-official-icon)"><path fill="#242424" d="M80.642 15.667a5 5 0 0 0-5-5H18.973a5 5 0 0 0-5 5V39a5 5 0 0 0 5 5H75.64a5 5 0 0 1 5 5v6.667a5 5 0 0 1-5 5H38.974a5 5 0 0 0-5 5v23.334a5 5 0 0 0 5 5h36.668a5 5 0 0 1 5 5v13.334a5 5 0 0 0 5 5h23.333a5 5 0 0 0 5-5V89.001a5 5 0 0 0-5-5H85.642a5 5 0 0 1-5-5v-6.667a5 5 0 0 1 5-5h23.333a5 5 0 0 0 5-5V39a5 5 0 0 0-5-5H85.642a5 5 0 0 1-5-5z" /></g><defs><clipPath id="retool-official-icon-a-official-icon"><path fill="#fff" d="M0 0h128v128H0z" /></clipPath></defs></svg>;

export function RetoolIconLogo({
  title = "Retool",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RetoolIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RetoolIconLogo;
