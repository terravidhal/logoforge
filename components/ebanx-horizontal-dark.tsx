/**
 * EBANX logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/ebanx) · Artwork: official-site (trademark).
 * EBANX is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const EbanxHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 370 67" {...props}><path fill="#fff" fillRule="evenodd" d="M0 .049v65.517h24.924v-11.15H11.806V37.363h11.807V26.868H11.806V11.2h13.118V.05zm69.197 30.755c5.393-3.061 8.745-8.09 8.745-14.066 0-9.693-6.923-16.69-19.896-16.69H34.288v65.518h24.196c13.92 0 21.717-8.89 21.717-19.677-.073-6.85-3.717-12.098-11.004-15.086M55.714 11.199c7.434 0 10.713 3.061 10.713 7.58 0 4.882-4.3 8.162-11.806 8.162h-8.527V11.199zm-.291 43.217h-9.329V37.363h9.329c8.964 0 12.608 3.133 12.608 8.089s-3.644 8.964-12.608 8.964m262.688-20.77L370 66.296h-22.082l-41.541-26.164-39.5 26.163H246.69l49.339-32.65-30.974-19.53c-2.477-1.531-4.882-2.843-7.87-2.843-4.883 0-9.037 3.207-9.037 9.693V48.95c0 11.88-5.539 18.001-15.596 18.001-6.122 0-11.296-2.842-16.252-8.308l-40.958-45.549c-1.384-1.457-2.405-1.895-3.571-1.895-2.04 0-3.644 1.312-3.644 4.154v37.168c0 10.13-5.83 14.43-13.409 14.43-6.341 0-10.422-2.915-14.284-8.016l-5.83-7.726h-33.306v15.013H89.565V15.5c0-10.057 5.32-15.45 13.92-15.45 4.955 0 9.255 2.405 13.774 8.38l34.617 45.987c.728.947 1.53 1.385 2.332 1.385 1.239 0 2.186-.948 2.186-2.697V16.811c0-11.15 6.851-16.69 15.086-16.69 5.684 0 10.64 2.916 14.357 7.07l41.468 46.059c1.749 1.895 3.352 2.624 4.81 2.624 2.404 0 4.226-1.822 4.226-4.883V22.13c0-14.94 8.454-22.01 20.989-22.01 5.029 0 10.495 1.823 15.596 5.03l34.836 21.936L347.553.777h20.188zM101.298 13.823v26.892h25.362l-21.208-28.131c-.656-.947-1.312-1.312-2.186-1.312-1.02 0-1.968.729-1.968 2.55" clipRule="evenodd" /></svg>;

export function EbanxHorizontalDarkLogo({
  title = "EBANX",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <EbanxHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default EbanxHorizontalDarkLogo;
