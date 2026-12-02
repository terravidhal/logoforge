/**
 * Typeform logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/typeform) · Artwork: official-site (trademark).
 * Typeform is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TypeformIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-labelledby="header-typeform-icon-title" viewBox="0 0 43 24" {...props}><path fill="currentColor" fillRule="evenodd" d="M0 5.425C0 1.852 1.408 0 3.78 0s3.78 1.852 3.78 5.425v10.823c0 3.573-1.407 5.424-3.78 5.424S0 19.822 0 16.249zM25.464 0h-7.813c-7.01 0-7.562 3.027-7.562 7.063l-.009 7.536c0 4.208.528 7.073 7.598 7.073h7.786c7.032 0 7.549-3.016 7.549-7.052V7.074c0-4.047-.54-7.074-7.549-7.074" clipRule="evenodd" /></svg>;

export function TypeformIconLogo({
  title = "Typeform",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TypeformIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TypeformIconLogo;
