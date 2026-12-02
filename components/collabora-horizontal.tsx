/**
 * Collabora Online logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/collabora) · Artwork: official-site (trademark).
 * Collabora Online is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CollaboraHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 267.25 120.25" {...props}><path fill="#5c3dcc" d="M206.647 97.643c-20.723 0-37.528-16.791-37.528-37.517 0-20.725 16.805-37.529 37.528-37.529 20.727 0 37.527 16.804 37.527 37.529 0 20.727-16.8 37.517-37.527 37.517m0-95.831c-32.203 0-58.313 26.109-58.313 58.313 0 32.197 26.11 58.313 58.313 58.313 32.198 0 58.305-26.116 58.305-58.313 0-32.203-26.107-58.313-58.305-58.313m-92.131 28.422L99.783 44.966l16.431 15.486-16.299 15.369 14.719 14.723 30.095-30.092z" /><path fill="#8b8b89" d="M60.34 119.092c-14.537 0-27.723-5.049-39.181-15.012C8.299 92.848 1.785 78.041 1.785 60.071c0-15.956 5.9-29.811 17.532-41.188C30.829 7.561 44.875 1.816 61.051 1.816c16.05 0 30.007 5.812 41.46 17.266L87.304 34.297C79.922 26.914 71.332 23.33 61.051 23.33c-10.478 0-19.204 3.567-26.672 10.916-7.455 7.294-11.081 15.744-11.081 25.825 0 11.642 3.931 20.73 11.991 27.779 7.528 6.539 15.729 9.725 25.051 9.725 10.652 0 19.484-3.558 26.999-10.878l15.023 15.401c-11.572 11.276-25.711 16.994-42.022 16.994" /></svg>;

export function CollaboraHorizontalLogo({
  title = "Collabora Online",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CollaboraHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CollaboraHorizontalLogo;
