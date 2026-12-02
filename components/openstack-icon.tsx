/**
 * OpenStack logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/openstack) · Artwork: official-site (trademark).
 * OpenStack is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OpenstackIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" viewBox="0 0 209.67 180.35" {...props}><g style={{
    opacity: 0.98
  }}><path d="M461.82 215.24h-150a17.17 17.17 0 0 0-17.12 17.12v40.35h41.61v-6.59a9.26 9.26 0 0 1 9.26-9.26h82.53a9.26 9.26 0 0 1 9.26 9.26v6.59H479v-40.35a17.18 17.18 0 0 0-17.18-17.12m-24.49 129.48a9.27 9.27 0 0 1-9.26 9.26h-82.53a9.27 9.27 0 0 1-9.26-9.26v-6.59h-41.61v40.34a17.17 17.17 0 0 0 17.12 17.13h150A17.18 17.18 0 0 0 479 378.47v-40.34h-41.67Z" style={{
      fill: "#ed1944"
    }} transform="translate(-294.67 -215.24)" /><path d="M0 69.37h41.62v41.62H0zm142.66 0h41.62v41.62h-41.62z" style={{
      fill: "#ed1944"
    }} /></g><path d="M504.33 386.39a9.2 9.2 0 1 0-9.2 9.21 9.21 9.21 0 0 0 9.2-9.21m-9.2 6.94a6.94 6.94 0 1 1 6.94-6.94 6.94 6.94 0 0 1-6.94 6.94" style={{
    fill: "#ed1944"
  }} transform="translate(-294.67 -215.24)" /><path d="M498.58 384.72v-.05a2.88 2.88 0 0 0-.76-2.09 3.38 3.38 0 0 0-2.45-.86H492v9h1.86v-3H495l1.66 3h2.14l-1.92-3.35a2.72 2.72 0 0 0 1.7-2.65m-1.88.06a1.3 1.3 0 0 1-1.47 1.35h-1.38v-2.72h1.34c1 0 1.51.45 1.51 1.35Z" style={{
    fill: "#ed1944"
  }} transform="translate(-294.67 -215.24)" /></svg>;

export function OpenstackIconLogo({
  title = "OpenStack",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OpenstackIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OpenstackIconLogo;
