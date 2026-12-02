/**
 * Hoppscotch logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/hoppscotch) · Artwork: official-github (MIT).
 * Hoppscotch is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const HoppscotchIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 512" {...props}><path fill="#10b981" d="M0 0h512v512H0z" /><circle cx={197.76} cy={157.84} r={10} fill="#fff" fillOpacity={0.75} /><circle cx={259.76} cy={161.84} r={12} fill="#fff" fillOpacity={0.75} /><circle cx={319.76} cy={177.84} r={10} fill="#fff" fillOpacity={0.75} /><path fill="url(#hoppscotch-official-icon-a-official-icon)" d="M344.963 235.676c2.075-12.698-38.872-29.804-90.967-38.094-52.09-8.296-96.404-4.665-98.48 8.033-.257 1.035 0 1.812.263 2.853-1.298-.521-76.714 211.212-76.714 211.212H364.14s-17.621-181.414-20.211-181.414c.515-.772 1.035-1.549 1.035-2.59Z" /><path fill="#a7f3d0" fillOpacity={0.5} d="M314.902 227.386c-1.298 8.033-30.839 9.845-66.343 4.402-35.247-5.7-62.982-16.843-61.684-24.618.521-2.59 3.888-4.665 9.331-5.7-18.141.777-30.062 4.145-31.096 9.845-1.555 10.628 34.726 25.139 81.373 32.657 46.647 7.512 85.782 4.665 87.594-5.7 1.041-6.226-9.33-12.961-26.431-19.439 4.923 2.847 7.513 5.957 7.256 8.553" /><path fill="url(#hoppscotch-official-icon-b-official-icon)" d="M333.557 157.413c-3.104-32.137-27.729-59.351-60.9-64.53-33.172-5.186-64.531 12.954-77.749 42.238 21.251 1.298 44.057 3.631 67.904 7.518 25.396 3.888 49.237 9.074 70.745 14.774" /><path fill="url(#hoppscotch-official-icon-c-official-icon)" d="M74.142 158.002c-2.59 15.808 30.319 35.247 81.894 51.055-.257-1.04-.257-1.818-.257-2.853 2.07-12.698 46.127-16.328 98.48-8.032 52.347 8.29 93.037 25.396 90.961 38.094-.257 1.04-.514 1.818-1.035 2.589 53.645.778 90.968-7.512 93.557-23.32 3.625-24.104-74.638-56.498-174.93-72.306-100.555-15.808-185.045-9.331-188.67 14.773m115.586-1.298c.778-4.145 4.665-7.255 8.81-6.477s7.256 4.665 6.478 8.81c-.52 4.145-4.665 6.998-8.81 6.478-4.145-.778-7.255-4.666-6.478-8.811m59.866 4.145c.777-5.7 6.22-9.587 11.92-8.547 5.7.778 9.588 6.215 8.553 11.921-1.041 5.442-6.478 9.33-11.92 8.553-5.706-.778-9.594-6.221-8.553-11.927m62.975 15.294c.778-4.145 4.665-7.255 8.81-6.478s7.255 4.666 6.478 8.811c-.515 4.145-4.665 7.255-8.81 6.477s-7.256-4.665-6.478-8.81" /><defs><radialGradient id="hoppscotch-official-icon-b-official-icon" cx={0} cy={0} r={1} gradientTransform="matrix(0 32.7063 -69.3245 0 264.232 124.706)" gradientUnits="userSpaceOnUse"><stop stopColor="#047857" /><stop offset={1} stopColor="#064e3b" /></radialGradient><radialGradient id="hoppscotch-official-icon-c-official-icon" cx={0} cy={0} r={1} gradientTransform="translate(255.837 186.754)scale(1389.61)" gradientUnits="userSpaceOnUse"><stop stopColor="#047857" /><stop offset={0.115} stopColor="#064e3b" /></radialGradient><linearGradient id="hoppscotch-official-icon-a-official-icon" x1={224.998} x2={224.998} y1={157.606} y2={403.696} gradientUnits="userSpaceOnUse"><stop stopColor="#86efac" stopOpacity={0.75} /><stop offset={0.635} stopColor="#fff" stopOpacity={0.2} /><stop offset={1} stopColor="#fff" stopOpacity={0} /></linearGradient></defs></svg>;

export function HoppscotchIconLogo({
  title = "Hoppscotch",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <HoppscotchIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default HoppscotchIconLogo;
