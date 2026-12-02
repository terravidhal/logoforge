/**
 * Serverless logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/serverless) · Artwork: official-site (trademark).
 * Serverless is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ServerlessIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 65 65" {...props}><path stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth={4.002} d="M15.28 16.038c-3.735 4.002-6.403 9.604-6.403 16.807 0 5.336 1.868 10.404 4.802 14.406 3.468 4.535 8.537 7.203 11.205 8.27v-1.868s0-4.268 2.4-8.003c-5.335-.267-9.603-5.335-9.603-11.204 0-2.135.8-4.002 2.134-5.603l.267-5.068c0-1.334 1.334-2.134 2.668-1.868l5.602 2.134c1.6-.266 3.201-.533 5.069-.533s3.468.267 5.068.533l4.802-2.4c1.334-.534 2.668.533 2.668 1.867l.267 5.069c1.334 1.6 2.134 3.734 2.134 5.602 0 5.869-4.268 10.67-9.604 11.204 2.401 3.735 2.401 8.004 2.401 8.004v1.867c2.668-1.067 7.737-3.735 11.205-8.27 2.934-3.735 4.802-9.07 4.802-14.406 0-7.203-2.668-12.805-6.403-16.807-5.069-5.068-12.005-7.47-17.874-7.47s-12.805 2.402-17.607 7.737" /></svg>;

export function ServerlessIconLogo({
  title = "Serverless",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ServerlessIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ServerlessIconLogo;
