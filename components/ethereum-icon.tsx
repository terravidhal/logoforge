/**
 * Ethereum logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/ethereum) · Artwork: official-site (trademark).
 * Ethereum is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const EthereumIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1920" {...props}><path d="M959.8 730.9 420 976.3l539.8 319.1 539.9-319.1z" opacity={0.6} /><path d="M420.2 976.3 960 1295.4V80.6z" opacity={0.45} /><path d="M960 80.6v1214.8l539.8-319.1z" opacity={0.8} /><path d="m420 1078.7 539.8 760.7v-441.8z" opacity={0.45} /><path d="M959.8 1397.6v441.8l540.2-760.7z" opacity={0.8} /></svg>;

export function EthereumIconLogo({
  title = "Ethereum",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <EthereumIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default EthereumIconLogo;
