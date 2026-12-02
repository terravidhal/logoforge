/**
 * Chef logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/chef) · Artwork: official-site (trademark).
 * Chef is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ChefIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 152.2 162.5" {...props}><path d="M152.2 127.5c-.1 2-1.2 3.8-2.8 4.9L110 155.2V67.4L34 23.5 73.3.7c1.8-.9 3.9-.9 5.7 0L152.2 43zM93 77.1 40.9 47.2c-1.8-.9-3.9-.9-5.7 0L.1 67.4 55 99.1v63.4l35.2-20.3c1.7-1.1 2.7-2.9 2.8-4.9zM.1 130.8l38 22.1v-44z" style={{
    fill: "#5ce500"
  }} /></svg>;

export function ChefIconLogo({
  title = "Chef",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ChefIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ChefIconLogo;
