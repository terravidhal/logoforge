/**
 * BrowserStack logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/browserstack) · Artwork: official-site (trademark).
 * BrowserStack is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BrowserstackIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 165 165" {...props}><path fill="#44d4f2" d="M99.959 159.104c-13.662 7.644-30.488 7.709-44.212.168L0 128.65l43.93-24.662 77.025 43.364z" /><path fill="#e86f32" d="M23.145 29.123C9.362 36.695.155 50.793 0 66.13v62.52l43.91 24.119V17.546z" /><path fill="#02b2d6" d="M43.905 152.766 0 128.653l43.905-24.649z" /><path fill="#6db64c" d="M141.738 135.759c13.783-7.571 22.99-21.669 23.144-37.007v-62.52l-43.91-24.119v135.223z" /><path fill="#f5bb60" d="M64.935 5.78c13.662-7.645 30.487-7.71 44.211-.17l55.736 30.622-43.918 24.662L43.938 17.53z" /><path fill="#e28c23" d="m164.882 36.23-43.904 24.635V12.117z" /></svg>;

export function BrowserstackIconLogo({
  title = "BrowserStack",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BrowserstackIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BrowserstackIconLogo;
