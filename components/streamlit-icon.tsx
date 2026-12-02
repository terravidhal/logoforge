/**
 * Streamlit logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/streamlit) · Artwork: official-site (Apache-2.0).
 * Streamlit is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const StreamlitIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 512" {...props}><path fill="#ff2b2b" d="m255.968 288.494-89.757-47.427-155.805-82.314c-.142-.142-.426-.142-.569-.142-5.689-2.702-11.52 2.985-9.386 8.672l79.388 202.402.014.043c.086.199.157.398.242.597 3.257 7.549 10.368 12.212 18.105 14.046.654.142 1.123.272 1.908.428.782.174 1.875.411 2.814.482.156.014.299.014.455.029h.114c.114.014.227.014.341.028h.157c.099.014.213.014.313.014h.184c.114.014.228.014.342.014l62.347 6.795a820.7 820.7 0 0 0 177.827 0l62.348-6.795c1.208 0 2.389-.056 3.527-.17l1.081-.128c.042-.014.099-.014.142-.029.242-.028.483-.071.725-.113.356-.043.711-.114 1.067-.185.711-.156 1.034-.27 1.999-.602s2.567-.911 3.57-1.394c1.003-.484 1.698-.947 2.538-1.473a45 45 0 0 0 3.026-2.074c.432-.33.728-.542 1.041-.84l-.171-.1z" /><path fill="#7d353b" d="M501.789 158.755h-.142L345.784 241.07l86.642 128.988 79.19-202.773v-.284c1.991-5.971-4.124-11.374-9.827-8.246" /><path fill="#bd4043" d="M264.274 119.615c-3.982-5.815-12.658-5.815-16.498 0l-81.565 121.453 89.757 47.427 170.099 89.862c1.068-1.045 1.924-2.064 2.83-3.14 1.28-1.579 2.475-3.27 3.527-5.161l-86.642-128.988z" /></svg>;

export function StreamlitIconLogo({
  title = "Streamlit",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <StreamlitIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default StreamlitIconLogo;
