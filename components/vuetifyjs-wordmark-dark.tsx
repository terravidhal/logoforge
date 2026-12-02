/**
 * Vuetify logo — Wordmark · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vuetifyjs) · Artwork: official-site (MIT).
 * Vuetify is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VuetifyjsWordmarkDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1431 319" {...props}><path fill="#1697f6" d="m187.897 71.248-73.373 127.115L184 318.772l92.021-159.386L368 0H229.005z" /><path fill="#aeddff" d="m92.02 159.386 4.82 8.382 68.638-118.942L193.68 0H0z" /><path fill="#1867c0" d="M229.005 0C263.785 114.458 184 318.772 184 318.772l-69.476-120.409z" /><path fill="#7bc6ff" d="M193.68 0C47.142 0 96.84 167.768 96.84 167.768z" /><path fill="#fff" d="M492.935 207h-36.07l-58.03-114.724h34.567l41.748 86.335 41.665-86.335h34.567zm212.748-38.659q0 8.6-4.258 16.199-4.258 7.597-12.775 13.275t-21.292 9.018q-12.692 3.256-29.724 3.256-17.034 0-29.892-3.256-12.775-3.34-21.291-9.018t-12.775-13.275q-4.259-7.599-4.259-16.199V92.276h30.894v64.96q0 5.762 1.419 10.938 1.503 5.094 5.511 8.934 4.092 3.841 11.356 6.096 7.347 2.254 19.037 2.254 11.606 0 18.87-2.254t11.272-6.096q4.09-3.84 5.511-8.934 1.419-5.177 1.419-10.938v-64.96h30.977zM740.751 207V92.276h116.144v24.465h-84.332v18.953h79.99v24.465h-79.99v22.377h85.5V207zm211.58-89.758V207h-30.977v-89.758h-48.679V92.276h128.415v24.966zM1021.63 207V92.276h30.98V207zm97.94-90.259v19.955h74.57v24.465h-74.57V207h-30.97V92.276h109.63v24.465zm177.1 43.418V207h-30.9v-46.841l-55.6-67.883h34.73l36.41 46.174 36.23-46.174h34.74z" /></svg>;

export function VuetifyjsWordmarkDarkLogo({
  title = "Vuetify",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VuetifyjsWordmarkDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VuetifyjsWordmarkDarkLogo;
