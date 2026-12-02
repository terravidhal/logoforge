/**
 * Sanity logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/sanity) · Artwork: official-github (MIT).
 * Sanity is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SanityIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 512" {...props}><path fill="#0b0b0b" d="M0 0h512v512H0z" /><path fill="#0b0b0b" d="M0 0h256v256H0z" /><g clipPath="url(#sanity-official-icon-a-official-icon)"><path fill="#fff" d="m431.519 304.966-13.922-24.233-67.337 41.026 74.791-95.255 11.307-6.637-2.798-4.205 5.137-6.566-23.6-19.651-10.802 13.77-218.042 127.614 80.616-96.98 150.155-82.336-14.266-27.587-81.786 44.829 40.274-48.419L338.174 100l-90.639 109.026-90.02 49.387 68.92-91.146 43.186-22.485-13.715-27.894-125.821 65.519 34.311-45.42-23.967-19.202L68 213.678l1.124.898 13.531 27.563 80.296-41.829-73.186 96.767 11.995 9.613 7.133 13.794 84.538-46.364-93.093 112.001 23.073 20.336 4.633-5.574 224.579-131.865-74.562 94.996 1.216 1.015-.115.071 15.458 26.902 99.171-60.441-38.187 61.646L381.199 410 442 311.863z" /></g><defs><clipPath id="sanity-official-icon-a-official-icon"><path fill="#fff" d="M68 100h374v310H68z" /></clipPath></defs></svg>;

export function SanityIconLogo({
  title = "Sanity",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SanityIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SanityIconLogo;
