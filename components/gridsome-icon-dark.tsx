/**
 * Gridsome logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/gridsome) · Artwork: official-site (MIT).
 * Gridsome is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GridsomeIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 249 248" {...props}><path fill="#fff" d="M170.405 124.39c0-12.221 10.008-22.127 22.354-22.127h32.577c12.346 0 22.664 9.906 22.664 22.127s-10.318 22.127-22.664 22.127h-32.577c-12.346 0-22.354-9.907-22.354-22.127m-68.355.032c0-12.238 9.945-22.159 22.199-22.159s22.198 9.921 22.198 22.159-9.944 22.159-22.198 22.159-22.199-9.921-22.199-22.159" /><path fill="#fff" fillRule="evenodd" d="M145.832 20.89c.496 11.925-8.782 21.995-20.723 22.49-51.548 2.138-83.018 42.49-81.486 80.803.477 11.927-8.624 21.982-20.565 22.458S.614 137.492.137 125.565C-2.36 63.128 49.84 1.405 123.312.192c11.941-.495 22.023 8.771 22.519 20.697" clipRule="evenodd" /><path fill="url(#gridsome-official-icon-dark-a-official-icon-dark)" fillRule="evenodd" d="M.07 123.251C.363 198.689 62.349 248.54 125.02 247c73.981-2.638 127.424-66.825 122.98-124.121-1.03-11.901-11.598-21.124-23.535-20.552-11.938.572-21.151 10.7-20.579 22.623 1.673 34.822-30.476 77.469-79.93 78.838-39.283.965-78.611-29.843-80.334-77.791-.46 11.116-9.233 20.192-20.564 20.644-11.942.476-22.444-9.149-22.92-21.076a108 108 0 0 1-.068-2.314" clipRule="evenodd" /><defs><linearGradient id="gridsome-official-icon-dark-a-official-icon-dark" x1={124} x2={124} y1={247} y2={102.23} gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity={0.95} /><stop offset={1} stopColor="#fff" stopOpacity={0.5} /></linearGradient></defs></svg>;

export function GridsomeIconDarkLogo({
  title = "Gridsome",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GridsomeIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GridsomeIconDarkLogo;
