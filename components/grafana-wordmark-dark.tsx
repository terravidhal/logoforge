/**
 * Grafana logo — Wordmark · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/grafana) · Artwork: official-github (trademark).
 * Grafana is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GrafanaWordmarkDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 168 36.6" {...props}><path d="M34.1 18.9c-.4 9.3-7.7 16.6-16.9 16.6C7.5 35.5.4 27.7.4 18.2S8.2.9 17.7.9c4.3 0 8.5 1.8 12 5.2l-2.8 3.4c-2.7-2.3-6-4-9.2-4-7 0-12.7 5.7-12.7 12.7 0 7.1 5.4 12.7 12.2 12.7 6.2 0 11-4.5 12-10.3h-14v-4.1h18.9zm16.1-2.3h-2.6c-2.8 0-5.2 2.3-5.2 5.2v13.4h-4.6v-23h3.8v1.9c1.2-1.2 3.2-1.9 5.4-1.9h5zm25.1 18.6h-3.9v-2.9c-3 3-7.8 4.4-12.6 2.3-3.6-1.6-6.2-4.8-7-8.7-1.4-7.4 4.4-14 11.7-14 3.1 0 5.8 1.2 7.9 3.3v-2.9h4v22.9zm-4.7-9.8c1.1-4.7-2.5-8.9-7.1-8.9-4 0-7.2 3.3-7.2 7.2 0 4.5 3.9 7.9 8.5 7.2 2.8-.6 5.1-2.7 5.8-5.5m13.9-14.5v1.3h7.3v4h-7.3v19H80V11.1C80 6 83.6 3 88.2 3h5.5l-1.8 4.3h-3.7c-2.1 0-3.7 1.6-3.7 3.6m31.7 24.3h-3.9v-2.9c-3 3-7.8 4.4-12.6 2.3-3.6-1.6-6.2-4.8-7-8.7-1.4-7.4 4.4-14 11.7-14 3.1 0 5.8 1.2 7.9 3.3v-2.9h4v22.9zm-4.7-9.8c1.1-4.7-2.5-8.9-7.1-8.9-4 0-7.2 3.3-7.2 7.2 0 4.5 3.9 7.9 8.5 7.2 2.9-.6 5.2-2.7 5.8-5.5m29.3-3.8v13.6h-4.6V21.6c0-2.9-2.3-5.2-5.2-5.2s-5.2 2.3-5.2 5.2v13.6h-4.6v-23h3.8v2c1.7-1.5 3.9-2.3 6.2-2.3 5.4-.1 9.6 4.3 9.6 9.7m27.1 13.6H164v-2.9c-3 3-7.8 4.4-12.6 2.3-3.6-1.6-6.2-4.8-7-8.7-1.4-7.4 4.4-14 11.7-14 3.1 0 5.8 1.2 7.9 3.3v-2.9h4v22.9zm-4.8-9.8c1.1-4.7-2.5-8.9-7.1-8.9-4 0-7.2 3.3-7.2 7.2 0 4.5 3.9 7.9 8.5 7.2 2.9-.6 5.2-2.7 5.8-5.5" style={{
    fill: "#e6e7e8"
  }} /></svg>;

export function GrafanaWordmarkDarkLogo({
  title = "Grafana",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GrafanaWordmarkDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GrafanaWordmarkDarkLogo;
