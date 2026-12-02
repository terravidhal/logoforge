/**
 * ngrok logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/ngrok) · Artwork: official-site (trademark).
 * ngrok is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NgrokIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 256 256" {...props}><path fill="#fff" d="M210.695 58.494c-3.381-4.044-7.198-7.535-11.288-10.637-3.654-2.715-7.525-5.098-11.724-7.037-2.018-.942-4.144-1.717-6.38-2.438-3.217-1.052-6.707-1.773-10.306-2.382h-45.369L95.636 70.739V36.72H32V220h63.637V96.336H155.4l4.963-.11v123.719H224V105.312q0-14.627-2.781-26.096c-1.854-7.59-5.344-14.46-10.524-20.722" /></svg>;

export function NgrokIconDarkLogo({
  title = "ngrok",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NgrokIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NgrokIconDarkLogo;
