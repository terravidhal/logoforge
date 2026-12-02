/**
 * Basecamp logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/basecamp) · Artwork: official-site (trademark).
 * Basecamp is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BasecampIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32" {...props}><path fill="#29353c" fillRule="evenodd" d="M16 2.563c8.13 0 14.609 9.7 15.92 18.597.071.49.107.736.055 1.206-.032.287-.22.94-.347 1.2-.207.425-.32.556-.547.82-3.135 3.643-9.004 5.052-15.08 5.052S4.055 28.029.919 24.385c-.226-.263-.34-.394-.547-.82a5.3 5.3 0 0 1-.347-1.199c-.053-.47-.016-.716.056-1.206C1.39 12.263 7.87 2.563 16 2.563m4.145 6.386c-1.406 0-5.338 6.965-7.141 6.965-1.804 0-2.741-3.17-4.959-3.157-2.196.012-4.459 4.898-5.532 7.566-.3.749-.45 1.123-.303 1.82s.354.898.766 1.3C4.566 24.99 8.217 27.239 16 27.239c7.795 0 11.445-2.256 13.031-3.803.409-.398.613-.598.756-1.307.142-.71-.01-1.07-.315-1.79-.689-1.628-1.908-4.163-3.592-6.337-1.903-2.455-4.328-5.053-5.735-5.053" clipRule="evenodd" /></svg>;

export function BasecampIconLogo({
  title = "Basecamp",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BasecampIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BasecampIconLogo;
