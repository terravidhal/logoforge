/**
 * Penpot logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/penpot) · Artwork: official-github (other).
 * Penpot is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PenpotIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" {...props}><path d="m159.46 0-52.576 74.053v41.861L61.13 137.676l-.412-.194V410.58l178.38 84.273L250 500l10.9-5.146 178.382-84.273v-273.1l-.336.159-45.768-21.768V74.053l-1.6-2.252L340.598 0 288.02 74.053v.074l-38.26-53.884-37.962 53.469-1.358-1.911zm9.302 43.016 20.336 28.64h-59.275l20.1-28.305zm181.138 0 20.336 28.64h-59.275l20.096-28.305zM259.062 63.26l20.336 28.64h-59.273l20.096-28.305zm-134.86 22.83h28.114v94.663l-28.113-13.282zm42.547 0h27.973l-.003 114.694-27.973-13.214zm138.589 0h28.116l-.003 101.384-28.11 13.28zm42.547 0h27.972v81.35l-27.972 13.214zm-133.383 20.242h28.113V223.41l-28.113-13.282zm42.547 0h27.972l-.003 104.022-27.972 13.217zm136.126 31.112 24.752 10.12-24.752 11.692zm-286.291.037v21.81l-24.749-11.693zm-24.367 34.41 156.58 73.97V470.74l-156.58-73.968zm334.964 0v224.88L260.899 470.74V245.862z" /></svg>;

export function PenpotIconLogo({
  title = "Penpot",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PenpotIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PenpotIconLogo;
