/**
 * Adobe Lightroom logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/adobe-lightroom) · Artwork: official-site (trademark).
 * Adobe Lightroom is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AdobeLightroomIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" className="adobe-lightroom-official-icon-lightroom-2025" viewBox="0 0 240 240" {...props}><path fill="#001e36" d="M196.959 0H43.041C19.271 0 0 19.27 0 43.041V196.96C0 220.73 19.27 240 43.041 240H196.96c23.77 0 43.04-19.27 43.04-43.041V43.041C240 19.271 220.73 0 196.959 0" /><path fill="#31a8ff" d="M53.193 63.709h30.713v84.378h50.858v26.255h-81.57zm127.31 22.952c6.771 0 12.219.826 14.696 1.651v22.457c-1.981-.495-5.779-.826-8.916-.826-6.11 0-9.577.496-12.715 1.652v62.747h-28.897V93.926c10.403-4.623 20.806-7.265 35.832-7.265" /></svg>;

export function AdobeLightroomIconLogo({
  title = "Adobe Lightroom",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AdobeLightroomIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AdobeLightroomIconLogo;
