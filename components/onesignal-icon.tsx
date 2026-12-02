/**
 * OneSignal logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/onesignal) · Artwork: official-site (trademark).
 * OneSignal is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OnesignalIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" {...props}><svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" style={{
    display: "inline"
  }} viewBox="0 0 1000 1000" {...props}><svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" transform="translate(0 1.953)scale(1.95313)" viewBox="0 0 512 510" {...props}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 510" {...props}><path fill="#051b2c" d="M255.492 0C114.252.275-.8 116.083.004 257.133.71 388.868 101.305 497.017 229.99 509.985a2.95 2.95 0 0 0 2.274-.749 2.94 2.94 0 0 0 .963-2.189V255.654h-19.832a2.945 2.945 0 0 1-2.943-2.939v-39.631a2.94 2.94 0 0 1 2.943-2.938h62.44a2.944 2.944 0 0 1 2.942 2.938v293.963a2.937 2.937 0 0 0 3.227 2.938C411.17 496.968 512 388.075 512 255.654 512 114.29 397.105-.274 255.492 0m72.817 453.026a2.95 2.95 0 0 1-2.68-.371 2.95 2.95 0 0 1-1.243-2.401v-41.962a4.4 4.4 0 0 1 2.53-3.977 165 165 0 0 0 68.48-60.779 164.7 164.7 0 0 0 25.484-87.882c0-91.653-75.367-166.047-167.448-164.637-87.588 1.332-159.434 71.848-162.23 159.279a164.65 164.65 0 0 0 23.992 90.971 164.96 164.96 0 0 0 69.913 63.048 4.42 4.42 0 0 1 2.541 3.977v41.972a2.95 2.95 0 0 1-1.243 2.401 2.95 2.95 0 0 1-2.681.371C102.619 423.328 44.74 345.084 45.574 253.695c1.03-114.163 94.415-207.305 208.77-208.186 116.788-.901 212.086 93.72 212.086 210.145 0 90.537-57.624 167.879-138.121 197.372" /></svg></svg></svg></svg>;

export function OnesignalIconLogo({
  title = "OneSignal",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OnesignalIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OnesignalIconLogo;
