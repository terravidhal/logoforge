/**
 * Craft logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/craft) · Artwork: official-github (trademark).
 * Craft is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CraftIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 100 100" {...props}><path d="M89.6 0H10.5C4.7 0 0 4.7 0 10.5v78.9C0 95.3 4.7 100 10.5 100h79c5.7 0 10.5-4.7 10.5-10.5v-79C100.1 4.7 95.4 0 89.6 0M49.8 60.9c3.3 0 6.8-1.3 10.2-4.3l4.7 5.4c-4.9 4-10.5 6.2-16.1 6.2-11.1 0-18.1-7.4-16.5-17.8s11.1-17.8 22.3-17.8c5.4 0 10.4 2.1 13.9 6L61.7 44c-1.9-2.5-5-4.1-8.5-4.1-6.7 0-11.8 4.3-12.9 10.5-1 6.2 2.7 10.5 9.5 10.5" style={{
    fill: "#e5422b"
  }} /></svg>;

export function CraftIconLogo({
  title = "Craft",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CraftIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CraftIconLogo;
