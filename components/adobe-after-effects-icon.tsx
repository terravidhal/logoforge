/**
 * Adobe After Effects logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/adobe-after-effects) · Artwork: official-site (trademark).
 * Adobe After Effects is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AdobeAfterEffectsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" className="adobe-after-effects-official-icon-after-effects-64-2025" viewBox="0 0 64 64" {...props}><path fill="#00005b" d="M52.522 0H11.478C5.138 0 0 5.139 0 11.478v41.044C0 58.862 5.139 64 11.478 64h41.044C58.862 64 64 58.861 64 52.522V11.478C64 5.138 58.861 0 52.522 0" /><path fill="#99f" d="M16.357 16.988h9.423L36.348 46.49h-8.63L26.264 42H15.212l-1.452 4.49H5.481zm7.618 18.01L20.76 25.09l-3.214 9.908zm34.545-.661a22 22 0 0 1-.22 3.083H43.9c.881 2.201 2.995 3.258 6.297 3.258 2.378 0 4.447-.44 6.517-1.41l.088 6.121c-2.246 1.145-4.667 1.542-7.794 1.542-7.706 0-12.857-4.271-12.857-12.021 0-7.09 4.931-11.801 11.448-11.801 6.693 0 10.92 4.315 10.92 11.228M43.635 32.4h7.706c-.176-2.07-1.453-3.523-3.699-3.523-2.157 0-3.523 1.145-4.007 3.523" /></svg>;

export function AdobeAfterEffectsIconLogo({
  title = "Adobe After Effects",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AdobeAfterEffectsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AdobeAfterEffectsIconLogo;
