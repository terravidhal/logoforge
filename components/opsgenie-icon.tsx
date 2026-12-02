/**
 * Opsgenie logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/opsgenie) · Artwork: official-site (trademark).
 * Opsgenie is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const OpsgenieIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 48 48" {...props}><path fill="#ffc716" d="M0 12C0 5.373 5.373 0 12 0h24c6.627 0 12 5.373 12 12v24c0 6.627-5.373 12-12 12H12C5.373 48 0 42.627 0 36z" /><g clipPath="url(#opsgenie-official-icon-a-official-icon)"><path fill="#101214" d="M25.357 38.528c-.956.705-1.46.655-2.417-.05-4.632-3.324-8.913-7.1-11.783-11.028-.302-.403-.15-.957.302-1.209l5.237-3.273q.68-.453 1.209.151c2.014 2.317 3.978 4.583 6.244 6.194 2.266-1.611 4.23-3.877 6.244-6.193q.528-.605 1.208-.152l5.237 3.273c.453.252.605.806.302 1.209-2.87 3.928-7.15 7.704-11.783 11.078M24.15 24.076c4.129 0 7.553-3.373 7.553-7.503 0-4.129-3.424-7.603-7.553-7.603-4.13 0-7.553 3.424-7.553 7.603s3.323 7.503 7.553 7.503" /></g><defs><clipPath id="opsgenie-official-icon-a-official-icon"><path fill="#fff" d="M11 8.97h26.297v30.062H11z" /></clipPath></defs></svg>;

export function OpsgenieIconLogo({
  title = "Opsgenie",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <OpsgenieIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default OpsgenieIconLogo;
