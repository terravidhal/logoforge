/**
 * Adobe Xd logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/adobe-xd) · Artwork: official-site (trademark).
 * Adobe Xd is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AdobeXdIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" data-name="Adobe XD 64" viewBox="0 0 64 62" {...props}><path fill="#470137" d="M11.4 0h41.4A11.17 11.17 0 0 1 64 11.291v39.418A11.34 11.34 0 0 1 52.6 62H11.4A11.34 11.34 0 0 1 0 50.709V11.291A11.216 11.216 0 0 1 11.4 0" data-name="Path 99498" /><path fill="#ff61f6" d="m33.6 16.123-8 13.2 8.6 14v.4H28c-.4 0-.8 0-1-.4-.6-1.2-1.2-2.2-1.8-3.4s-1.2-2.2-1.8-3.4a19 19 0 0 0-2-3.4c-.6 1.2-1.2 2.2-1.8 3.4s-1.2 2.2-1.8 3.4-1.2 2.2-1.8 3.4c-.2.4-.4.4-.6.4h-6v-.4l8.2-13.6-8-13.6v-.2l.2-.2h6.4l.2.2a28 28 0 0 0 1.8 3.4 30 30 0 0 0 2 3.4c.6 1.2 1.2 2.2 1.8 3.4.6-1.2 1.2-2.4 1.8-3.4.6-1.2 1.2-2.2 1.8-3.4s1.2-2.2 1.8-3.4v-.2h6l.2.2Z" data-name="Path 99499" /><path fill="#ff61f6" d="M46 44.342a14.35 14.35 0 0 1-5.8-1.2 9.9 9.9 0 0 1-4-3.6 11.1 11.1 0 0 1-1.4-6 10.97 10.97 0 0 1 5.6-9.8 14.2 14.2 0 0 1 6.8-1.6h1.4v-8.4c0-.2 0-.4.2-.4h5.4l.2.2v27a4.4 4.4 0 0 0 .2 1.6c0 .2 0 .4-.2.4a15.9 15.9 0 0 1-4.4 1.2 12.9 12.9 0 0 1-4 .6m2.6-5.4v-11.8c-.2 0-.4-.2-.8-.2H47a8 8 0 0 0-3 .6 5.3 5.3 0 0 0-2.2 2 5.72 5.72 0 0 0-.8 3.4 13.5 13.5 0 0 0 .4 2.8 2.9 2.9 0 0 0 1.2 1.8 8 8 0 0 0 1.8 1 8.5 8.5 0 0 0 2.2.4h1.2c.2.2.4 0 .8 0" data-name="Path 99500" /></svg>;

export function AdobeXdIconLogo({
  title = "Adobe Xd",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AdobeXdIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AdobeXdIconLogo;
