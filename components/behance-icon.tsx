/**
 * Behance logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/behance) · Artwork: official-site (trademark).
 * Behance is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BehanceIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" className="behance-official-icon-behance-2025" viewBox="0 0 240 240" {...props}><path fill="#000b1d" d="M196.959 0H43.041C19.271 0 0 19.27 0 43.041V196.96C0 220.73 19.27 240 43.041 240H196.96c23.77 0 43.04-19.27 43.04-43.041V43.041C240 19.271 220.73 0 196.959 0" /><path fill="#fff" d="M29.689 63.708h52.179c26.089 0 38.968 13.375 38.968 29.227 0 10.733-3.632 18.494-12.549 23.282 9.908 4.128 16.182 11.559 16.347 23.943.166 19.98-16.016 34.181-46.564 34.181H29.689zm48.71 43.428c7.266 0 11.725-3.138 11.725-9.577 0-5.945-3.798-9.413-12.054-9.413H60.236v18.99zm.496 42.766c7.926 0 14.036-2.972 14.036-10.567 0-6.11-3.633-10.238-13.045-10.238h-19.65v20.805zm135.519-21.135c0 3.963-.33 8.256-.825 11.558h-53.996c3.303 8.257 11.229 12.219 23.613 12.219 8.916 0 16.677-1.651 24.438-5.283l.331 22.952c-8.422 4.293-17.503 5.779-29.228 5.779-28.896 0-48.215-16.017-48.215-45.079 0-26.584 18.493-44.253 42.932-44.253 25.099 0 40.95 16.182 40.95 42.107m-16.347-66.71V81.21h-48.546V62.057zM158.603 121.5h28.896c-.66-7.761-5.449-13.21-13.87-13.21-8.091 0-13.21 4.294-15.026 13.21" /></svg>;

export function BehanceIconLogo({
  title = "Behance",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BehanceIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BehanceIconLogo;
