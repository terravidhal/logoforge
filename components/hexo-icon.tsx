/**
 * Hexo logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/hexo) · Artwork: official-site (MIT).
 * Hexo is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const HexoIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 512 512" {...props}><path fill="#0e83cd" d="m256.4 25.8-200 115.5-.4 230.2 199.6 114.7 200-115.5.4-230.2zM349 354.6l-18.4 10.7-18.6-11V275H200v79.6l-18.4 10.7-18.6-11v-197l18.5-10.6 18.5 10.8V237h112v-79.6l18.5-10.6 18.5 10.8z" /></svg>;

export function HexoIconLogo({
  title = "Hexo",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <HexoIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default HexoIconLogo;
