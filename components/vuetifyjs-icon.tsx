/**
 * Vuetify logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vuetifyjs) · Artwork: official-site (MIT).
 * Vuetify is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VuetifyjsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 400 400" {...props}><path fill="#1697f6" d="m203.087 130.155-58.124 100.697L200 326.236l72.896-126.261 72.862-126.26H235.651z" /><path fill="#aeddff" d="m127.137 199.975 3.818 6.64 54.373-94.222 22.34-38.678H54.242z" /><path fill="#1867c0" d="M235.651 73.715C263.203 164.385 200 326.236 200 326.236l-55.037-95.384z" /><path fill="#7bc6ff" d="M207.668 73.715c-116.082 0-76.713 132.9-76.713 132.9z" /></svg>;

export function VuetifyjsIconLogo({
  title = "Vuetify",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VuetifyjsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VuetifyjsIconLogo;
