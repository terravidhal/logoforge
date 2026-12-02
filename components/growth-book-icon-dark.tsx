/**
 * GrowthBook logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/growth-book) · Artwork: official-github (MIT).
 * GrowthBook is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GrowthBookIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" {...props}><g data-name="logo mark"><path d="m102.259 112.286 167.413-94.2s-15.783 13.884-15.089 43.938c.74 32.029 15.089 43.939 15.089 43.939L250 97 96 157.287s-3.739-10.476-3.8-18.372c-.159-19.48 10.059-26.629 10.059-26.629" data-name="Rectangle 12 copy 5" style={{
      fill: "#fff",
      fillRule: "evenodd"
    }} /><path d="m66.644 173.868 182.91-66.908s-15.783 13.884-15.089 43.939c.74 32.029 15.089 43.938 15.089 43.938L224 185 59.827 217.317s-3.184-9.656-3.242-16.82c-.158-19.481 10.059-26.629 10.059-26.629" data-name="Rectangle 12 copy 3" style={{
      fill: "#fff",
      fillRule: "evenodd"
    }} /><path d="m31.059 228.127 192.988-34.621s-15.783 13.884-15.089 43.938c.74 32.029 15.089 43.939 15.089 43.939H32.5S21.168 274.5 21 253.756c-.158-19.481 10.059-25.629 10.059-25.629" style={{
      fill: "#fff",
      fillRule: "evenodd"
    }} /></g></svg>;

export function GrowthBookIconDarkLogo({
  title = "GrowthBook",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GrowthBookIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GrowthBookIconDarkLogo;
