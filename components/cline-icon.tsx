/**
 * Cline logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/cline) · Artwork: official-site (trademark).
 * Cline is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ClineIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 112 112" {...props}><path fill="#1c1c24" d="M56 6.398c6.067 0 10.4 4.485 10.4 10.063 0 1.542-.338 3.6-.888 5.937h17.5c5.406 0 9.788 4.383 9.788 9.789v13.677l12.268 12.78a.8.8 0 0 1 0 1.109L92.8 72.53v13.68c0 5.406-4.382 9.788-9.788 9.788H28.988c-5.406 0-9.788-4.382-9.788-9.788V72.531L6.932 59.753a.8.8 0 0 1 0-1.108L19.2 45.865V32.186c0-5.406 4.383-9.788 9.788-9.789h17.5c-.55-2.337-.888-4.395-.888-5.937 0-5.578 4.333-10.062 10.4-10.063m-15.09 38.4a5.2 5.2 0 0 0-5.2 5.2v18.4a5.2 5.2 0 1 0 10.4 0v-18.4a5.2 5.2 0 0 0-5.2-5.2m29.6 0a5.2 5.2 0 0 0-5.2 5.2v18.4a5.2 5.2 0 0 0 10.4 0v-18.4a5.2 5.2 0 0 0-5.2-5.2" /></svg>;

export function ClineIconLogo({
  title = "Cline",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ClineIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ClineIconLogo;
