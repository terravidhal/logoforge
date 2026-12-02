/**
 * TON logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/ton) · Artwork: official-site (trademark).
 * TON is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TonIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 86 86" {...props}><circle cx={43.004} cy={43.004} r={43.004} fill="#30a1f5" /><path fill="#fff" d="M26.959 22.628c-5.974 0-9.762 6.445-6.756 11.655l19.803 34.325c1.33 2.306 4.663 2.306 5.993 0l19.807-34.325c3.002-5.202-.786-11.655-6.756-11.655zm32.083 6.055c1.362 0 2.163 1.445 1.514 2.57L50.153 49.876l-.002.003-4.127 7.984v-29.18zm-19.07.004v29.167l-4.123-7.98-.002-.003-10.406-18.612-.03-.054c-.594-1.118.203-2.518 1.544-2.518z" /></svg>;

export function TonIconLogo({
  title = "TON",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TonIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TonIconLogo;
