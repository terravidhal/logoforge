/**
 * Rackspace logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/rackspace) · Artwork: official-site (trademark).
 * Rackspace is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RackspaceIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 239.1 300" {...props}><path d="m119.3 71.2 12-63.4H56.9l-55.3 291h84.5l22.8-120C122.4 108 163 79.7 220.7 88.5l16.6-86.8c-52-4.7-98.4 25-118 69.5m-16.5 222.4c.3-2.9-1.9-5.2-4.7-5.2s-5.4 2.3-5.7 5.2c-.3 2.6 1.7 5.2 4.7 5.2 2.9 0 5.4-2.3 5.7-5.2m-.7 0c-.2 2.5-2.4 4.5-4.9 4.5s-4.2-2-4-4.4c.2-2.5 2.4-4.5 4.9-4.5s4.2 2 4 4.4m-3.6.7.8 2.4h-.8l-.8-2.4h-1.2l-.4 2.4h-.8l1.2-6.1h2c.9 0 1.6.7 1.6 1.6 0 .8-.5 1.9-1.7 2.2Zm0-3h-1.4l-.4 2.3H98c.7 0 1.3-.5 1.4-1.2.1-.5-.3-1.1-.9-1.1" style={{
    fill: "#ed1c24"
  }} /></svg>;

export function RackspaceIconLogo({
  title = "Rackspace",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RackspaceIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RackspaceIconLogo;
