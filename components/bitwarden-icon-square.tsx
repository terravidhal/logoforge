/**
 * Bitwarden logo — App icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/bitwarden) · Artwork: official-github (trademark).
 * Bitwarden is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BitwardenIconSquareLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 1024 1024" {...props}><path d="M0 0h1024v1024H0z" style={{
    fill: "#175ddc"
  }} /><path d="M829.8 128.6c-6.5-6.5-14.2-9.7-23-9.7H217.2c-8.9 0-16.5 3.2-23 9.7s-9.7 14.2-9.7 23v393.1q0 43.95 17.1 87.3c11.4 28.8 25.6 54.4 42.5 76.8 16.9 22.3 37 44.1 60.4 65.3s45 38.7 64.7 52.7c19.8 14 40.4 27.2 61.9 39.7s36.8 20.9 45.8 25.3 16.3 7.9 21.7 10.2c4.1 2 8.5 3.1 13.3 3.1s9.2-1 13.3-3.1c5.5-2.4 12.7-5.8 21.8-10.2 9-4.4 24.3-12.9 45.8-25.3 21.5-12.5 42.1-25.7 61.9-39.7s41.4-31.6 64.8-52.7c23.4-21.2 43.5-42.9 60.4-65.3s31-47.9 42.5-76.8q17.1-43.2 17.1-87.3v-393c.1-8.9-3.2-16.6-9.7-23.1m-76 419.8c0 142.3-241.8 264.9-241.8 264.9V203h241.8z" style={{
    fill: "#fff"
  }} /></svg>;

export function BitwardenIconSquareLogo({
  title = "Bitwarden",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BitwardenIconSquareLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BitwardenIconSquareLogo;
