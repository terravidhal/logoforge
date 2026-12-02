/**
 * Strapi logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/strapi) · Artwork: official-github (other).
 * Strapi is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const StrapiIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 800 800" {...props}><path fill="#4945ff" d="M39 282c0-118 0-176.9 36.6-213.5C112.2 32 171.1 32 288.9 32h221.2c117.8 0 176.7 0 213.3 36.6S760 164.1 760 281.9v221.2c0 117.8 0 176.7-36.6 213.3S627.9 753 510.1 753H288.9c-117.8 0-176.7 0-213.3-36.6S39 620.9 39 503.1V281.9Z" /><path fill="#fff" fillRule="evenodd" d="M536.4 250.7H293.7v123.8h123.8v123.7h123.8V255.5c0-2.6-2.2-4.8-4.9-4.8" clipRule="evenodd" /><path fill="#fff" d="M412.7 374.5h4.8v4.8h-4.8z" /><path fill="#9593ff" d="M293.8 374.5h119c2.6 0 4.8 2.1 4.8 4.8v119h-119a4.8 4.8 0 0 1-4.8-4.9v-119Z" /><path fill="#9593ff" d="M417.5 498.2h123.8L421.6 618a2.4 2.4 0 0 1-4-1.7v-118ZM293.8 374.5h-118a2.4 2.4 0 0 1-1.7-4.1l119.7-119.7z" /></svg>;

export function StrapiIconLogo({
  title = "Strapi",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <StrapiIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default StrapiIconLogo;
