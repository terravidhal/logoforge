/**
 * Carrd logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/carrd) · Artwork: official-site (trademark).
 * Carrd is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CarrdIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 552" {...props}><path d="M450.4 76.5c-3.5-2.2-7.9-2.4-11.6-.7l-127.3 61L41.2 7.2c-3.7-1.8-8.1-1.5-11.6.7C26.1 10 24 13.9 24 18v324.5c0 4.8 2.9 9.2 7.4 11.1l140.5 58.8V536c0 4.1 2.1 8 5.6 10.2 1.9 1.2 4.2 1.8 6.4 1.8 1.8 0 3.5-.4 5.2-1.2L449.2 422c4.2-2 6.8-6.2 6.8-10.8V86.6c0-4.1-2.1-7.9-5.6-10.1M48 334.5V37.1l235.8 113.1-59.1 28.4-121.3-55.2c-6-2.7-13.1-.1-15.9 6-2.7 6-.1 13.1 6 15.9l103.1 46.9-17.8 8.6c-4.2 2-6.8 6.2-6.8 10.8v14.3l-69-27.8c-6.1-2.5-13.1.5-15.6 6.7-2.5 6.1.5 13.1 6.7 15.6l77.9 31.4v49L103 273c-6.1-2.5-13.1.5-15.6 6.7-2.5 6.1.5 13.1 6.7 15.6l77.9 31.4v59.8zm384 69.1L195.9 516.9V219L432 105.7zM235.5 276.8c-2.9-6-.4-13.1 5.6-16l135.3-65.4c6-2.9 13.1-.4 16 5.6s.4 13.1-5.6 16l-135.3 65.4c-1.7.8-3.5 1.2-5.2 1.2-4.5 0-8.8-2.5-10.8-6.8m0 74.9c-2.9-6-.4-13.1 5.6-16l135.3-65.4c6-2.9 13.1-.4 16 5.6s.4 13.1-5.6 16l-135.3 65.4c-1.7.8-3.5 1.2-5.2 1.2-4.5 0-8.8-2.5-10.8-6.8m0 74.9c-2.9-6-.4-13.1 5.6-16l135.3-65.4c6-2.9 13.1-.4 16 5.6s.4 13.1-5.6 16l-135.3 65.4c-1.7.8-3.5 1.2-5.2 1.2-4.5 0-8.8-2.5-10.8-6.8" /></svg>;

export function CarrdIconLogo({
  title = "Carrd",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CarrdIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CarrdIconLogo;
