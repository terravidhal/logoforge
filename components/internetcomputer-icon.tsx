/**
 * Internet Computer logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/internetcomputer) · Artwork: official-site (trademark).
 * Internet Computer is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const InternetcomputerIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" {...props}><defs><linearGradient id="internetcomputer-official-icon-a-official-icon" x1={224.79} x2={348.07} y1={257.75} y2={133.46} gradientTransform="matrix(1 0 0 -1 0 272)" gradientUnits="userSpaceOnUse"><stop offset={0.21} stopColor="#f15a24" /><stop offset={0.68} stopColor="#fbb03b" /></linearGradient><linearGradient id="internetcomputer-official-icon-b-official-icon" x1={133.95} x2={10.67} y1={106.43} y2={230.72} gradientTransform="matrix(1 0 0 -1 0 272)" gradientUnits="userSpaceOnUse"><stop offset={0.21} stopColor="#ed1e79" /><stop offset={0.89} stopColor="#522785" /></linearGradient></defs><path fill="url(#internetcomputer-official-icon-a-official-icon)" d="M271.6 0c-20 0-41.9 10.9-65 32.4-10.9 10.1-20.5 21.1-27.5 29.8 0 0 11.2 12.9 23.5 26.8 6.7-8.4 16.2-19.8 27.3-30.1 20.5-19.2 33.9-23.1 41.6-23.1 28.8 0 52.2 24.2 52.2 54.1 0 29.6-23.4 53.8-52.2 54.1-1.4 0-3-.2-5-.6 8.4 3.9 17.5 6.7 26 6.7 52.8 0 63.2-36.5 63.8-39.1 1.5-6.7 2.4-13.7 2.4-20.9C358.6 40.4 319.6 0 271.6 0" transform="translate(4 17.4)scale(.1561)" /><path fill="url(#internetcomputer-official-icon-b-official-icon)" d="M87.1 179.8c20 0 41.9-10.9 65-32.4 10.9-10.1 20.5-21.1 27.5-29.8 0 0-11.2-12.9-23.5-26.8-6.7 8.4-16.2 19.8-27.3 30.1-20.5 19-34 23.1-41.6 23.1C58.4 144 35 119.8 35 89.9c0-29.6 23.4-53.8 52.2-54.1 1.4 0 3 .2 5 .6-8.4-3.9-17.5-6.7-26-6.7C13.4 29.6 3 66.1 2.4 68.8.9 75.5 0 82.5 0 89.7c0 49.7 39 90.1 87.1 90.1" transform="translate(4 17.4)scale(.1561)" /><path fill="#29abe2" fillRule="evenodd" d="M23.872 26.72c-.906-.875-5.308-4.45-9.523-4.575-7.524-.187-9.725 5.277-9.928 5.98 1.452-6.12 6.822-10.694 13.19-10.725 5.199 0 10.46 5.104 14.347 9.71l.015-.016s1.748 2.014 3.668 4.183c0 0 2.186 2.576 4.496 4.84.906.874 5.292 4.401 9.507 4.526 7.727.219 9.865-5.557 9.974-5.994-1.42 6.166-6.806 10.755-13.206 10.787-5.198 0-10.458-5.105-14.36-9.71 0 .016-.016.016-.016.031 0 0-1.749-2.013-3.669-4.183.016 0-2.17-2.591-4.495-4.855" clipRule="evenodd" /></svg>;

export function InternetcomputerIconLogo({
  title = "Internet Computer",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <InternetcomputerIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default InternetcomputerIconLogo;
