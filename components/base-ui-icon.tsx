/**
 * Base UI logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/base-ui) · Artwork: official-github (MIT).
 * Base UI is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BaseUiIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 38 52" {...props}><path fill="#fff" fillRule="evenodd" d="M20 50h-2C7.884 50 0 41.041 0 30.4V2h2c7.877 0 14.4 5.431 16.902 12.859a2.88 2.88 0 0 1 2.221-.825C30.543 14.617 38 22.437 38 32c0 9.941-8.059 18-18 18" clipRule="evenodd" /><path fill="#000" d="M21 16.03c-.551-.033-1 .418-1 .97v31c8.837 0 16-7.163 16-16 0-8.5-6.63-15.453-15-15.97m-3 5.57V48C9.163 48 2 40.12 2 30.4V4c8.837 0 16 7.88 16 17.6" /></svg>;

export function BaseUiIconLogo({
  title = "Base UI",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BaseUiIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BaseUiIconLogo;
