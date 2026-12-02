/**
 * OpenZeppelin logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/openzeppelin) · Artwork: official-site (trademark).
 * OpenZeppelin is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OpenzeppelinIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 168 170" {...props}><rect width={168} height={169.146} fill="#0a76d9" rx={40.103} /><path fill="#fff" d="M91.791 50.554h-19.79c-2.139 0-4.145 1.604-4.412 3.877l-1.337 9.093v.133h-6.686c-1.738 0-3.209 1.471-3.209 3.21 0 1.872 1.471 3.209 3.21 3.342h5.615l-.936 6.285v.535h-6.685c-1.739 0-3.21 1.47-3.21 3.209 0 1.738 1.471 3.209 3.21 3.209h5.616L60.1 102.969l-.936 6.552-.535 3.476c-.4 2.808 1.605 5.215 4.413 5.215h14.976c2.14 0 4.011-1.604 4.412-3.877l2.808-17.918h6.953c12.569 0 22.865-10.43 22.598-23.132-.134-12.97-10.564-22.731-22.999-22.731M71.734 69.942l20.057.134c1.738 0 3.343 1.47 3.343 3.343a3.31 3.31 0 0 1-3.343 3.342H70.665zm20.19 19.522h-8.289c-2.14 0-4.012 1.605-4.413 3.878l-2.808 17.917H65.316l4.279-28.08H91.79c5.349 0 9.761-4.412 9.761-9.76 0-5.349-4.412-9.761-9.76-9.761l-18.988-.134.936-6.418h18.452c9.093 0 16.313 7.488 16.179 16.58-.267 8.825-7.621 15.778-16.446 15.778" /></svg>;

export function OpenzeppelinIconLogo({
  title = "OpenZeppelin",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OpenzeppelinIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OpenzeppelinIconLogo;
