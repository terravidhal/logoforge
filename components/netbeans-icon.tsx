/**
 * Netbeans logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/netbeans) · Artwork: official-site (Apache-2.0).
 * Netbeans is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NetbeansIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" {...props}><path d="M144.8 63.7 34.1 127.5 34 256v128.6L144.1 448c60.5 34.9 110.9 63.5 111.8 63.5 1 0 51.4-28.6 112-63.5L478 384.5V256l-.1-128.5-14.7-8.4c-8.1-4.6-57.5-33-109.9-63.2S257.5.7 256.8.5c-.7-.3-51.1 28.2-112 63.2m179.3 75c36.7 21.4 66.8 39 66.9 39.3 0 .3-30.3 17.8-67.3 39.1l-67.2 38.5-.3 78.3c-.1 45.6-.6 78.1-1.1 77.9s-31.1-17.8-68-39.3l-67.1-39V178.4l67.3-39.1c36.9-21.6 67.8-39.2 68.6-39.2.7-.1 31.4 17.3 68.2 38.6" /></svg>;

export function NetbeansIconLogo({
  title = "Netbeans",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NetbeansIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NetbeansIconLogo;
