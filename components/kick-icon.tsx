/**
 * Kick logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/kick) · Artwork: official-site (trademark).
 * Kick is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KickIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 26 26" {...props}><path fill="#53fc18" fillRule="evenodd" d="M1 0h8.767v5.795h2.822V2.822h2.973V0h8.616v8.616h-2.822v2.973h-2.972v2.822h2.972v2.973h2.822V26h-8.616v-2.822h-2.973v-2.972H9.767V26H1z" clipRule="evenodd" /></svg>;

export function KickIconLogo({
  title = "Kick",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KickIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KickIconLogo;
