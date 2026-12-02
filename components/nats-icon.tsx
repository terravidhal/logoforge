/**
 * NATS logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/nats) · Artwork: official-github (trademark).
 * NATS is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NatsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="2.42 -0.33 280.4 289.9" {...props}><path fill="#34a574" d="M142.8 5.3h134.7v109.2H142.8z" /><path fill="#27aae1" d="M8.1 5.3h134.7v109.2H8.1z" /><path d="M142.8 114.6h134.7v109.2H142.8z" style={{
    fill: "#8dc63f"
  }} /><path d="M8.1 114.6h134.7v109.2H8.1z" style={{
    fill: "#375c93"
  }} /><path d="m123 223.2 65.9 61v-61z" style={{
    fill: "#8dc63f"
  }} /><path d="m142.8 223.2.7 19.2-21.1-19.7z" style={{
    fill: "#375c93"
  }} /><path fill="#fff" d="M198.6 146.5V56.1h32.2V173H182L83.5 81v92.1H51.2v-117h50.5z" /></svg>;

export function NatsIconLogo({
  title = "NATS",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NatsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NatsIconLogo;
