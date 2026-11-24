/**
 * Unity logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/unity) · Artwork: official-site (trademark).
 * Unity is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const UnityIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" {...props}><style>{"@media (prefers-color-scheme:dark){path{fill:#fff}}"}</style><path d="M485.1 111.5v223.4l-76.4-44.7v-79.8c0-4.2-5-7.3-8.4-4.6l-100.4 58.4c-3.4 1.9-5.7 5.7-5.7 9.9v117.6c0 4.2 5 7.3 8.4 5l68.3-40.1 76 43.9L256 512 65.1 400.9l76-44.3 68.3 40.1c3.4 2.3 8.4-.8 8.4-5V274.1c0-4.2-2.3-8-5.7-9.9l-100-58.8c-3.8-2.3-8.8.8-8.8 5v79.8l-76.4 44.7V111.5L217.8 0v88.6l-68.7 40.1c-3.8 2.3-3.8 7.6 0 9.9l101.2 59.2c3.4 1.9 8 1.9 11.5 0L363 138.6c3.8-2.3 3.8-7.6 0-9.9l-68.7-40.1V0c-.1 0 190.8 111.5 190.8 111.5" style={{
    fill: "#000"
  }} /></svg>;

export function UnityIconLogo({
  title = "Unity",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <UnityIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default UnityIconLogo;
