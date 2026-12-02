/**
 * Dropbox logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/dropbox) · Artwork: official-site (trademark).
 * Dropbox is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const DropboxIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 34 34" {...props}><rect width={32} height={32} x={1} y={1} fill="#fff" rx={7.314} /><path fill="#0061fe" d="m11.925 8.5-5.074 3.188 5.074 3.187L17 11.688l5.075 3.187 5.074-3.187L22.075 8.5 17 11.688z" /><path fill="#0061fe" d="m11.925 21.25-5.074-3.187 5.074-3.188L17 18.063zM17 18.063l5.075-3.188 5.074 3.188-5.074 3.187zm0 7.437-5.075-3.187L17 19.125l5.075 3.188z" /><rect width={32.914} height={32.914} x={0.543} y={0.543} stroke="#a69171" strokeOpacity={0.2} strokeWidth={0.914} rx={7.771} /></svg>;

export function DropboxIconLogo({
  title = "Dropbox",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <DropboxIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default DropboxIconLogo;
