/**
 * Help Scout logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/helpscout) · Artwork: official-site (trademark).
 * Help Scout is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const HelpscoutIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 80 96" {...props}><path fill="#304ddb" fillRule="evenodd" d="M37.73 25.659c7.017-7.086 7.017-18.574 0-25.659L5.264 32.786c-7.017 7.086-7.017 18.573 0 25.659zM5.334 95.743c-7.016-7.085-7.016-18.573 0-25.659L74.737 0c7.017 7.085 7.017 18.573 0 25.659zM42.266 96c-7.016-7.085-7.016-18.573 0-25.659l32.468-32.786c7.017 7.086 7.017 18.573 0 25.659z" clipRule="evenodd" /></svg>;

export function HelpscoutIconLogo({
  title = "Help Scout",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <HelpscoutIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default HelpscoutIconLogo;
