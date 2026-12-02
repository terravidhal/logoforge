/**
 * Chainlink logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/chainlink) · Artwork: official-site (trademark).
 * Chainlink is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ChainlinkIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 247 284" {...props}><path fill="#000" d="M123.5 0 0 70.973v141.945l123.5 70.972L247 212.918V70.973zm71.179 182.837-71.156 40.891-71.157-40.891v-81.783l71.157-40.892 71.156 40.892z" /></svg>;

export function ChainlinkIconLogo({
  title = "Chainlink",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ChainlinkIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ChainlinkIconLogo;
