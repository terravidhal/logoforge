/**
 * RisingWave logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/risingwave) · Artwork: official-site (trademark).
 * RisingWave is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RisingwaveIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 42 33" {...props}><path fill="#005eec" d="M21.14 17.832c-1.312-3.31-1.611-6.711-1.05-9.704-3.84 5.41-2.634 12.918 2.736 16.847a12.1 12.1 0 0 0 7.257 2.345c-3.724-1.463-7.114-4.863-8.946-9.488z" /><path fill="#005eec" d="M16.873 22.903c-3.605-8.033-1.023-17.016 5.77-20.066 2.62-1.176 5.483-1.295 8.22-.54C20.807-2.26 9.872.172 6.408 7.749 2.936 15.346 8.287 25.24 18.363 29.847c2.59 1.185 5.24 1.903 7.807 2.189-3.843-1.482-7.305-4.698-9.297-9.134z" /><path fill="#005eec" d="M23.781 5.7a4.13 4.13 0 0 1 3.576 3.343 4.13 4.13 0 1 0 5.761-4.485q-.299-.129-.605-.243a12.2 12.2 0 0 0-3.375-.515c-2.472-.046-4.817.656-6.714 1.948.361-.056.974-.094 1.354-.048zm5.399 13.18c-3.764-2.753-5.96-6.769-6.303-10.752-1.1 3.87-.2 8.269 2.763 11.55 4.232 4.685 11.161 5.418 15.986 1.883-3.964.994-8.586.14-12.445-2.682M4.957 7.009C1.422 9.753-.537 13.693.129 17.668c.805 4.784 5.786 8.686 10.57 9.652C4.992 23.224.251 15.458 4.957 7.01" /></svg>;

export function RisingwaveIconLogo({
  title = "RisingWave",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RisingwaveIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RisingwaveIconLogo;
