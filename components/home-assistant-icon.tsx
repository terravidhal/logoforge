/**
 * Home Assistant logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/home-assistant) · Artwork: official-site (trademark).
 * Home Assistant is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const HomeAssistantIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 240 241" {...props}><path fill="#f2f4f9" d="M240 224.813c0 8.25-6.75 15-15 15H15c-8.25 0-15-6.75-15-15v-90c0-8.25 4.77-19.77 10.61-25.61l98.78-98.78c5.83-5.83 15.38-5.83 21.21 0l98.79 98.79c5.83 5.83 10.61 17.36 10.61 25.61v90z" /><path fill="#18bcf2" d="m229.39 109.203-98.78-98.78c-5.83-5.83-15.38-5.83-21.21 0l-98.79 98.78C4.78 115.033 0 126.563 0 134.813v90c0 8.25 6.75 15 15 15h92.27l-40.63-40.63c-2.09.72-4.32 1.13-6.64 1.13-11.3 0-20.5-9.2-20.5-20.5s9.2-20.5 20.5-20.5 20.5 9.2 20.5 20.5c0 2.33-.41 4.56-1.13 6.65l31.63 31.63v-115.88c-6.8-3.34-11.5-10.32-11.5-18.39 0-11.3 9.2-20.5 20.5-20.5s20.5 9.2 20.5 20.5c0 8.07-4.7 15.05-11.5 18.39v81.27l31.46-31.46c-.62-1.96-.96-4.04-.96-6.2 0-11.3 9.2-20.5 20.5-20.5s20.5 9.2 20.5 20.5-9.2 20.5-20.5 20.5c-2.5 0-4.88-.47-7.09-1.29L129 208.943v30.88h96c8.25 0 15-6.75 15-15v-90c0-8.25-4.77-19.77-10.61-25.61z" /></svg>;

export function HomeAssistantIconLogo({
  title = "Home Assistant",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <HomeAssistantIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default HomeAssistantIconLogo;
