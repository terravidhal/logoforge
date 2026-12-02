/**
 * Google Cloud Run logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/google-cloud-run) · Artwork: official-site (trademark).
 * Google Cloud Run is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GoogleCloudRunIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" {...props}><path d="M0 0h512v512H0z" style={{
    fill: "none"
  }} /><path d="M144.4 272c-6.4 0-12.4-3.8-14.9-10.1l-74.1-186c-3.3-8.2.7-17.5 8.9-20.8s17.5.7 20.8 8.9l74.2 186c3.3 8.2-.7 17.5-8.9 20.8-1.9.8-3.9 1.1-5.9 1.1h-.1Z" style={{
    fill: "#fbbc04"
  }} /><path d="M256 272c-6.4 0-12.4-3.8-14.9-10.1L167 75.9c-2.6-6.6-.6-14.1 5-18.5s13.4-4.5 19.2-.4l260.1 186c7.2 5.1 8.9 15.1 3.7 22.3s-15.1 8.9-22.3 3.7L216.9 114.7l54 135.3c3.3 8.2-.7 17.5-8.9 20.8-1.9.8-4 1.1-5.9 1.1h-.1Z" style={{
    fill: "#ea4335"
  }} /><path d="m127.2 256-72 180c-3.3 8.2.7 17.5 8.9 20.8 3.1 1.2 4 1.1 5.9 1.1 6.3 0 12.4-3.8 14.9-10.1l74.4-186c.8-2 1.1-4 1.1-5.9h-33.2Z" style={{
    fill: "#34a853"
  }} /><path d="M414.5 256 216.8 397.2l54.1-135.3c.8-2 1.1-4 1.1-5.9h-33.2l-72 180c-2.6 6.6-.6 14.1 5 18.5 2.9 2.3 6.4 3.4 9.9 3.4s6.5-1 9.3-3l260.4-186c4.4-3.1 6.7-8 6.7-13h-43.6Z" style={{
    fill: "#4285f4"
  }} /></svg>;

export function GoogleCloudRunIconLogo({
  title = "Google Cloud Run",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GoogleCloudRunIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GoogleCloudRunIconLogo;
