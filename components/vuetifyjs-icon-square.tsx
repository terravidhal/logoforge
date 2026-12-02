/**
 * Vuetify logo — App icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vuetifyjs) · Artwork: official-site (MIT).
 * Vuetify is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VuetifyjsIconSquareLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 400 400" {...props}><circle cx={200.025} cy={199.975} r={186.895} fill="#fff" /><path fill="#aeddff" fillRule="evenodd" d="M200.025 390.404c105.171 0 190.428-85.258 190.428-190.429 0-105.17-85.257-190.428-190.428-190.428S9.596 94.805 9.596 199.975c0 105.171 85.258 190.429 190.429 190.429m0 3.793c107.265 0 194.221-86.957 194.221-194.222S307.29 5.754 200.025 5.754C92.759 5.754 5.803 92.71 5.803 199.975s86.956 194.222 194.222 194.222" clipRule="evenodd" /><path fill="#1697f6" d="m203.087 172.693-58.124 100.696L200 368.773l72.896-126.26 72.863-126.26H235.651z" /><path fill="#aeddff" d="m127.137 242.513 3.818 6.64 54.373-94.222 22.34-38.678H54.242z" /><path fill="#1867c0" d="M235.651 116.253C263.203 206.922 200 368.773 200 368.773l-55.037-95.384z" /><path fill="#7bc6ff" d="M207.668 116.253c-116.082 0-76.713 132.9-76.713 132.9z" /></svg>;

export function VuetifyjsIconSquareLogo({
  title = "Vuetify",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VuetifyjsIconSquareLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VuetifyjsIconSquareLogo;
