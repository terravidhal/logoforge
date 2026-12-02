/**
 * Elastic logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/elastic) · Artwork: official-site (trademark).
 * Elastic is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ElasticIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 205 204" {...props}><g clipPath="url(#elastic-official-icon-a-official-icon)"><path fill="#fff" d="M204.58 106.744a40.27 40.27 0 0 0-26.63-38 57 57 0 0 0 1.07-11 57.768 57.768 0 0 0-104.63-33.76 30.69 30.69 0 0 0-47.55 34.92A40.8 40.8 0 0 0 0 96.984a40.29 40.29 0 0 0 26.79 38.12 57.66 57.66 0 0 0 56.61 68.66 57.42 57.42 0 0 0 46.8-24.08 30.63 30.63 0 0 0 47.59-34.82 40.79 40.79 0 0 0 26.84-38.12" /><path fill="#fec514" d="m80.43 87.744 44.77 20.41 45.16-39.57a50.49 50.49 0 0 0-91.15-38.47l-7.52 39z" /><path fill="#02bcb7" d="M34.1 135.154a50.62 50.62 0 0 0 91.481 38.53l7.45-38.84-10-19-44.89-20.5z" /><path fill="#f04e98" d="m33.79 57.684 30.7 7.24 6.72-34.88a24.25 24.25 0 0 0-37.42 27.64" /><path fill="#1ba9f5" d="M31.15 64.984a33.84 33.84 0 0 0-1.47 63.74l43-38.91-7.89-16.83z" /><path fill="#9adc30" d="M133.44 173.684a24.1 24.1 0 0 0 25.378 2.509 24.09 24.09 0 0 0 13.412-21.689 24.3 24.3 0 0 0-1.46-8.41l-30.65-7.17z" /><path fill="#0b64dd" d="m139.68 130.894 33.75 7.89a34.15 34.15 0 0 0 23.24-32.13 33.78 33.78 0 0 0-21.82-31.56l-44.13 38.67z" /></g><defs><clipPath id="elastic-official-icon-a-official-icon"><path fill="#fff" d="M0 0h205v204H0z" /></clipPath></defs></svg>;

export function ElasticIconLogo({
  title = "Elastic",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ElasticIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ElasticIconLogo;
