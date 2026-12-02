/**
 * Pinterest logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/pinterest) · Artwork: official-site (trademark).
 * Pinterest is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PinterestIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 500 500" {...props}><path d="M157.2 481.8c-3.1-28.4-.9-55.6 5.3-81.9l25-107.7c-4.1-13.1-7.2-28.1-7.2-43.1 0-35 16.9-60 43.4-60 18.4 0 31.9 12.8 31.9 37.5 0 7.8-1.6 16.6-4.7 26.6l-10.9 36c-2.2 6.9-3.1 13.4-3.1 19.1 0 25 19.1 39.1 43.4 39.1 43.4 0 74.4-45 74.4-103.3 0-65-42.5-106.5-105.3-106.5-70 0-114.4 45.6-114.4 109 0 25.6 7.8 49.4 23.1 65.6-5 8.4-10.3 10-18.4 10-25 0-48.8-35.3-48.8-83.3 0-83.1 66.6-149.2 160-149.2 98.1 0 159.7 68.4 159.7 152.6 0 84.9-60 148.6-124.7 148.6-25.6 0-48.1-10.9-63.8-30.6l-12.8 51.9c-6.9 26.9-17.2 52.2-33.8 76.6 23.4 7.2 46.6 11.3 74.4 11.3C388 500.1 500 388.3 500 250.3S388.1.1 250 .1-.1 111.9-.1 249.9c0 104.6 64.5 194.7 157.3 231.9" /></svg>;

export function PinterestIconLogo({
  title = "Pinterest",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PinterestIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PinterestIconLogo;
