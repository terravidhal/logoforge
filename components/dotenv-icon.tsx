/**
 * dotenv logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/dotenv) · Artwork: official-github (other).
 * dotenv is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const DotenvIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" {...props}><path fill="#ecd53f" d="M0 0h200v200H0z" /><path d="M31 164h14v14H31zm60.986 14.41v-7.75H66.288v-12.52h23.094v-7.75H66.288v-10.198h24.82v-7.782H57v46zm16.599 0v-29.997l18.545 29.997h9.319v-46h-8.63v30.72l-18.826-30.72h-9.037v46zm59.335 0 16.474-46h-9.852l-11.265 34.045-11.641-34.045h-10.073l16.442 46z" /></svg>;

export function DotenvIconLogo({
  title = "dotenv",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <DotenvIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default DotenvIconLogo;
