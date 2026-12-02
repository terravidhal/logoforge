/**
 * Adobe InDesign logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/adobe-indesign) · Artwork: official-site (trademark).
 * Adobe InDesign is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AdobeIndesignIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" className="adobe-indesign-official-icon-indesign-64-2025" viewBox="0 0 64 64" {...props}><path fill="#49021f" d="M52.522 0H11.478C5.138 0 0 5.139 0 11.478v41.044C0 58.862 5.139 64 11.478 64h41.044C58.862 64 64 58.861 64 52.522V11.478C64 5.138 58.861 0 52.522 0" /><path fill="#f36" d="M15.43 16.988h8.19V46.49h-8.19zM26.421 35.13c0-8.014 5.989-12.021 12.197-12.021.837 0 1.718.088 2.246.176v-7.221h7.706v28.93c-1.85.924-5.504 1.893-9.467 1.893-6.782 0-12.682-3.831-12.682-11.757m14.443 5.328V29.67c-.528-.176-1.189-.309-2.07-.309-2.421 0-4.667 1.41-4.667 5.637 0 3.875 2.025 5.636 4.712 5.636.616 0 1.453-.044 2.025-.176" /></svg>;

export function AdobeIndesignIconLogo({
  title = "Adobe InDesign",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AdobeIndesignIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AdobeIndesignIconLogo;
