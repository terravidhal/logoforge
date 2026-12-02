/**
 * Deepgram logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/deepgram) · Artwork: official-site (trademark).
 * Deepgram is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const DeepgramIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" {...props}><g clipPath="url(#deepgram-official-icon-a-official-icon)"><path fill="#fff" d="M0 0h16v16H0z" /><path fill="url(#deepgram-official-icon-b-official-icon)" d="M0 0h16v16H0z" /><path fill="#1d1d1d" d="M2.5 12.04c1.619-.338 1.943-.985 1.943-2.766V6.71c0-1.78-.324-2.428-1.943-2.766L2.797 3c1.241.27 1.821.27 2.401.27.473 0 .945-.054 1.403-.108.46-.054.918-.108 1.404-.108 2.792 0 4.91 2.078 4.91 4.938s-2.118 4.938-4.91 4.938c-.486 0-.945-.054-1.404-.108s-.93-.108-1.403-.108c-.58 0-1.16 0-2.401.27zm5.505-.176c1.875 0 2.968-1.444 2.968-3.872S9.88 4.12 8.005 4.12c-1.16 0-1.89.634-1.89 2.59v2.564c0 1.956.73 2.59 1.89 2.59" /></g><defs><linearGradient id="deepgram-official-icon-b-official-icon" x1={8} x2={8} y1={0} y2={16} gradientUnits="userSpaceOnUse"><stop offset={0.55} stopColor="#e042ff" /><stop offset={1} stopColor="#fcfaf8" /></linearGradient><clipPath id="deepgram-official-icon-a-official-icon"><path fill="#fff" d="M0 0h16v16H0z" /></clipPath></defs></svg>;

export function DeepgramIconLogo({
  title = "Deepgram",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <DeepgramIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default DeepgramIconLogo;
