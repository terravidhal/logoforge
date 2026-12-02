/**
 * Alpine Linux logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/alpine-linux) · Artwork: official-site (trademark).
 * Alpine Linux is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AlpineLinuxIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" aria-label="Alpine Linux" viewBox="64 64 384 384" {...props}><path fill="#0d597f" d="M174.37 285.55c8.69 6.05 19 11.16 29.13 11.29v-40.46Zm94.27-64.74 24.97 24.7 5.34-5.33a6328 6328 0 0 0 53.48 53.3c1.6 1.56 15.67 10.45 41.9-7.8-32.09-31.44-95.37-95.2-95.37-95.2Zm-154.03 64.72c26.21 18.25 40.26 9.38 41.86 7.8l66.7-65.98s43.95 43.91 65.65 66.13c1.54 1.57 15.63 10.47 41.9-7.81L223.45 177.91ZM352.02 89.7 448 256l-95.98 166.3H159.98L64 256l95.98-166.3Z" /></svg>;

export function AlpineLinuxIconLogo({
  title = "Alpine Linux",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AlpineLinuxIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AlpineLinuxIconLogo;
