/**
 * Semaphore logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/semaphore) · Artwork: official-github (Apache-2.0).
 * Semaphore is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SemaphoreIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340.15 212.01" {...props}><g fill="#0a1120"><path d="M125.13 212.01c-23.97 0-47.94-9.29-66.2-27.86L0 124.36l35.24-35.84 58.93 59.78c16.98 17.27 44.8 17.27 61.78 0l46.66-47.45c6.71-6.82 17.69-6.82 24.4 0l23.11 23.51-58.78 59.93c-18.26 18.57-42.23 27.71-66.2 27.71h-.01z" /><path d="m304.76 123.78-58.93-59.93c-17.12-17.41-44.66-17.41-61.78 0L137.4 111.3c-6.71 6.82-17.69 6.82-24.4 0L89.89 87.79l58.93-59.93c36.52-37.15 95.88-37.15 132.4 0l58.93 59.93-35.38 35.99z" /></g></svg>;

export function SemaphoreIconLogo({
  title = "Semaphore",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SemaphoreIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SemaphoreIconLogo;
