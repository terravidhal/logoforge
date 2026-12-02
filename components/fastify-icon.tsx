/**
 * Fastify logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/fastify) · Artwork: official-site (MIT).
 * Fastify is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FastifyIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" {...props}><rect width={200} height={200} fill="#0a0b0d" rx={42} /><path fill="#fff" d="m164.665 68.32 4.365-11.25-.18-.72-43.02 11.34c4.59-6.66 3.015-11.97 3.015-11.97s-13.725 8.775-24.12 8.55S91 61.255 75.07 66.34 54.64 86.995 50.005 90.37c-4.59 3.33-19.035 14.445-19.035 14.445l13.05-4.185s-3.69 3.51-11.295 13.725v.045c1.215 1.71 6.57 8.775 11.88 7.245.585-.18 1.26-.495 2.025-.855 2.385 1.35 5.58 2.655 9.045 3.015 0 0-2.34-2.7-4.32-5.85l1.62-1.035-.27.18 4.995 1.8-.54-4.68h.045l4.86 1.8-.585-4.275 1.845-.9 5.085-19.26 21.06-14.4-1.665 4.23C83.53 91.9 75.52 94.375 75.52 94.375l-3.33 1.305c-2.52 2.925-3.555 3.645-4.41 13.545 2.025-.54 3.915-.63 5.67-.18 9 2.43 12.105 13.275 9.675 16.29-.585.72-2.025 2.025-3.87 3.51H75.61l-.045 2.97-.36.315H71.47l-.045 2.88-.99.72c-3.465.09-7.92-2.97-7.92-2.97.045 2.79 2.34 7.065 2.34 7.065l.405-.225-.36.27s9.36 6.21 15.255 3.915c5.22-2.07 18.765-12.735 30.465-17.775l35.37-9.36 4.68-12.06-26.955 7.11v-10.89l31.635-8.325 4.68-12.105-36.315 9.585V79.12ZM100.45 91.315l8.415-2.205.09.405-2.61 6.795-8.685 2.295zm2.88 14.535-8.685 2.295 2.835-7.29 8.37-2.205.135.405zm11.34-2.43-8.685 2.295 2.835-7.29 8.37-2.205.135.405z" /></svg>;

export function FastifyIconLogo({
  title = "Fastify",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FastifyIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FastifyIconLogo;
