/**
 * Adobe Photoshop logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/adobe-photoshop) · Artwork: official-site (trademark).
 * Adobe Photoshop is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AdobePhotoshopIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" className="adobe-photoshop-official-icon-photoshop-2025" viewBox="0 0 240 240" {...props}><path fill="#001e36" d="M196.959 0H43.041C19.271 0 0 19.27 0 43.041V196.96C0 220.73 19.27 240 43.041 240H196.96c23.77 0 43.04-19.27 43.04-43.041V43.041C240 19.271 220.73 0 196.959 0" /><path fill="#31a8ff" d="M83.806 63.706c31.374 0 49.042 14.696 49.042 39.299 0 28.732-23.943 40.29-46.4 40.29H71.257v31.044H40.544V63.706zM71.257 89.96v27.081h13.54c9.412 0 16.017-3.798 16.017-13.375 0-8.752-5.614-13.706-15.356-13.706zm67.833 78.93.166-25.595c8.751 5.78 20.97 9.413 29.392 9.413 5.779 0 8.421-1.652 8.421-4.624 0-3.302-3.633-4.624-10.568-6.77-13.375-3.963-28.071-9.412-28.071-26.915 0-17.834 14.696-27.74 35.997-27.74 10.073 0 18.329 1.485 25.594 4.622l-.165 24.439c-5.78-3.468-17.173-6.605-24.604-6.605-5.448 0-7.595 1.651-7.595 4.128 0 2.972 2.642 3.798 10.568 6.275 15.357 4.623 28.236 9.577 28.236 27.575 0 17.173-14.035 28.732-35.997 28.732-11.559 0-22.457-1.982-31.374-6.935" /></svg>;

export function AdobePhotoshopIconLogo({
  title = "Adobe Photoshop",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AdobePhotoshopIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AdobePhotoshopIconLogo;
