/**
 * Mattermost logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/mattermost) · Artwork: official-github (other).
 * Mattermost is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MattermostIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" {...props}><path d="m111.11 13.36.74 14.86c12.04 13.3 16.8 32.15 10.81 49.86-8.95 26.44-38.46 40.33-65.92 31.04s-42.45-38.26-33.5-64.7c6.01-17.77 21.32-29.87 39.05-33.07L71.87.03C41.99-.77 13.8 17.77 3.72 47.55c-12.4 36.6 7.24 76.33 43.85 88.73 36.6 12.4 76.33-7.24 88.73-43.85 10.07-29.74-1-61.55-25.14-79.07h-.03Z" style={{
    fill: "#fff",
    fillRule: "evenodd"
  }} /><path d="m93.95 57.21-.51-20.77-.41-11.95-.28-10.35s.07-4.99-.11-6.16c-.03-.25-.11-.44-.21-.62 0-.03-.02-.05-.03-.07 0-.02-.03-.05-.03-.07-.2-.33-.49-.59-.89-.72s-.8-.1-1.17.05h-.02s-.08.03-.13.07c-.16.08-.34.2-.51.36-.85.82-3.84 4.83-3.84 4.83l-6.5 8.06-7.59 9.25L58.7 45.31s-5.98 7.46-4.65 16.64c1.31 9.18 8.15 13.65 13.43 15.44 5.29 1.79 13.43 2.38 20.05-4.11s6.4-16.04 6.4-16.04l.02-.02Z" style={{
    fill: "#fff",
    fillRule: "evenodd"
  }} /></svg>;

export function MattermostIconDarkLogo({
  title = "Mattermost",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MattermostIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MattermostIconDarkLogo;
