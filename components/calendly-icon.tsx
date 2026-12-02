/**
 * Calendly logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/calendly) · Artwork: official-site (trademark).
 * Calendly is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CalendlyIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32" {...props}><path fill="url(#calendly-official-icon-a-official-icon)" d="M32 16c0 12.07-5.436 16-16 16S0 28.05 0 16 5.436 0 16 0s16 3.95 16 16" /><path fill="#fff" d="M16 28.578c-8.303 0-12.578-3.09-12.578-12.578S7.696 3.422 16 3.422 28.578 6.512 28.578 16c0 9.489-4.274 12.578-12.578 12.578m6.85-19.392C18.465 4.8 11.84 4.31 8.058 8.094 4.274 11.877 4.763 18.5 9.15 22.887c4.386 4.387 11.01 4.875 14.792 1.092 3.784-3.784 3.295-10.407-1.091-14.793M16 20.338c1.768 0 3.271-1.213 3.817-2.901a.36.36 0 0 1 .345-.253h1.887a.27.27 0 0 1 .268.302c-.416 3.699-2.552 4.95-6.317 4.95-4.22 0-6.392-1.572-6.392-6.4s2.171-6.4 6.392-6.4c3.766 0 5.9 1.252 6.317 4.95a.27.27 0 0 1-.268.303h-1.887a.36.36 0 0 1-.345-.253c-.546-1.688-2.048-2.901-3.817-2.901-2.229 0-4.035 1.925-4.035 4.301S13.77 20.338 16 20.338" /><defs><linearGradient id="calendly-official-icon-a-official-icon" x1={16} x2={16} y1={0} y2={32} gradientUnits="userSpaceOnUse"><stop stopColor="#6ab0ff" /><stop offset={1} stopColor="#4793eb" /></linearGradient></defs></svg>;

export function CalendlyIconLogo({
  title = "Calendly",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CalendlyIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CalendlyIconLogo;
