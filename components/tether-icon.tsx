/**
 * Tether logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/tether) · Artwork: official-site (trademark).
 * Tether is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TetherIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 111 90" {...props}><path fill="#009393" fillRule="evenodd" d="M24.483.862H88.05c1.516 0 2.918.786 3.674 2.061l18.52 31.219a4.02 4.02 0 0 1-.695 4.975L58.573 87.97c-1.651 1.583-4.308 1.583-5.96 0L1.708 39.183a4.02 4.02 0 0 1-.633-5.075L20.87 2.823c.77-1.218 2.139-1.96 3.613-1.96M79.842 14.8v8.76H61.734v6.073c12.718.649 22.26 3.314 22.33 6.51v6.66c-.071 3.195-9.612 5.86-22.33 6.51v14.904H49.711V49.313c-12.718-.65-22.26-3.315-22.33-6.51v-6.66c.07-3.196 9.612-5.861 22.33-6.51V23.56H31.603V14.8zm-24.12 29.937c13.572 0 24.916-2.254 27.692-5.264-2.354-2.553-10.87-4.562-21.68-5.113v6.358c-1.937.1-3.949.151-6.012.151s-4.074-.052-6.011-.15v-6.36c-10.811.552-19.326 2.561-21.68 5.114 2.776 3.01 14.12 5.264 27.691 5.264" clipRule="evenodd" /></svg>;

export function TetherIconLogo({
  title = "Tether",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TetherIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TetherIconLogo;
