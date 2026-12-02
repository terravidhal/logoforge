/**
 * Raycast logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/raycast) · Artwork: official-site (trademark).
 * Raycast is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RaycastIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 228 228" {...props}><g clipPath="url(#raycast-official-icon-a-official-icon)"><path fill="#ff6363" fillRule="evenodd" d="m227.987 113.987-11.89 11.903-45.11-45.11V56.987zM114.039 0l-11.89 11.89 45.097 45.097h23.793zM88.521 25.518 76.618 37.42l19.58 19.566h23.792zm82.518 82.53v23.794l19.501 19.566 11.903-11.89zm-6.859 44.19 6.807-6.808h-88.47V56.987l-6.807 6.82L62.94 51.1 51.05 62.99l12.758 12.772-6.82 6.756v13.627L37.421 76.566 25.518 88.47l31.469 31.47v27.229L11.89 102.097 0 113.987l114.039 114 11.903-11.89-45.11-45.11h27.229l31.47 31.482 11.903-11.903-19.579-19.579h13.627l6.808-6.807 12.771 12.759 11.891-11.891z" clipRule="evenodd" /></g><defs><clipPath id="raycast-official-icon-a-official-icon"><path fill="#fff" d="M0 0h228v228H0z" /></clipPath></defs></svg>;

export function RaycastIconLogo({
  title = "Raycast",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RaycastIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RaycastIconLogo;
