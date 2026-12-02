/**
 * LiveKit logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/livekit) · Artwork: official-site (trademark).
 * LiveKit is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const LivekitIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 512" {...props}><path fill="#000" fillRule="evenodd" d="M0 0h512v512H0zm288.005 223.995h-64.01v64.01h64.01v63.985H160.01V96H96v320h192.005v-63.985h63.985V416H416v-64.01h-63.985v-63.985h-64.01V224.02h64.01v-64.01H416V96h-64.01v64.01h-63.985z" clipRule="evenodd" /></svg>;

export function LivekitIconLogo({
  title = "LiveKit",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <LivekitIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default LivekitIconLogo;
