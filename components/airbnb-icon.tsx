/**
 * Airbnb logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/airbnb) · Artwork: official-site (trademark).
 * Airbnb is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AirbnbIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 142 152" {...props}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 142 152" {...props}><path fill="#ff385c" d="M133.958 93.86c-10.355-22.531-21.702-45.391-33.269-67.922-2.093-4.177-6.059-12.2-9.584-16.486C86.037 3.297 78.546 0 70.945 0s-15.092 3.297-20.16 9.452c-3.525 4.286-7.491 12.31-9.584 16.486C29.634 48.469 18.287 71.329 7.931 93.86c-1.321 2.967-4.516 10.001-5.728 13.188A35.2 35.2 0 0 0 0 119.248C0 137.383 14.211 152 33.159 152c15.643 0 28.092-10.001 37.786-20.443C80.639 141.999 93.088 152 108.731 152 127.679 152 142 137.383 142 119.248c0-4.176-.881-8.353-2.313-12.2-1.212-3.187-4.407-10.221-5.729-13.188m-63.013 20.222c-7.822-10.111-15.092-22.64-15.092-32.752 0-10.111 7.16-15.167 15.092-15.167s15.202 5.386 15.202 15.167c0 9.782-7.381 22.641-15.202 32.752m37.786 26.598c-11.585 0-21.522-8.083-30.323-17.794 9.075-11.292 19.086-27.278 19.086-41.556 0-16.815-13.109-26.487-26.549-26.487S44.506 64.515 44.506 81.33c0 14.275 9.941 30.255 18.983 41.547-8.802 9.716-18.742 17.803-30.33 17.803-12.558 0-21.812-9.562-21.812-21.432 0-2.858.44-5.495 1.432-8.243.991-2.528 4.186-9.562 5.508-12.309 10.355-22.531 21.482-45.172 33.049-67.702 2.093-4.177 5.618-11.101 8.262-14.288 2.864-3.517 6.83-5.386 11.347-5.386s8.482 1.869 11.347 5.386c2.644 3.187 6.169 10.111 8.262 14.288 11.567 22.53 22.693 45.171 33.049 67.702 1.322 2.747 4.516 9.781 5.508 12.309.991 2.748 1.542 5.385 1.542 8.243 0 11.87-9.364 21.432-21.922 21.432" /></svg><style>{"@media (prefers-color-scheme:light){:root{filter:none}}@media (prefers-color-scheme:dark){:root{filter:none}}"}</style></svg>;

export function AirbnbIconLogo({
  title = "Airbnb",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AirbnbIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AirbnbIconLogo;
