/**
 * AMD logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/amd) · Artwork: official-site (trademark).
 * AMD is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AmdWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" viewBox="0 0 139.72 33.32" {...props}><path d="M33 31.14h-7.79l-2.37-5.72H9.92l-2.16 5.72H.14L11.78 2.26h8.34Zm-16.89-22-4.28 11.25h8.89ZM61.1 2.26h6.27v28.88h-7.2v-18l-7.79 9.06h-1.1l-7.79-9.1v18h-7.2V2.26h6.27L51.83 13Zm24.51 0c10.54 0 16 6.56 16 14.48 0 8.3-5.25 14.4-16.77 14.4H72.86V2.26Zm-5.55 23.59h4.7c7.24 0 9.4-4.91 9.4-9.15 0-5-2.67-9.15-9.48-9.15h-4.62Z" style={{
    fill: "#fff"
  }} transform="translate(-.14 -.03)" /><path d="M130.64 9.08h-14.89L106.68 0h33.04v33.05l-9.08-9.08zm-14.9 14.9V10.9l-9.34 9.34v13.09h13.08l9.34-9.35z" style={{
    fill: "#fff"
  }} /></svg>;

export function AmdWordmarkLogo({
  title = "AMD",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AmdWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AmdWordmarkLogo;
