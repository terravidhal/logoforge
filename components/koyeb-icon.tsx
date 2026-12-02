/**
 * Koyeb logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/koyeb) · Artwork: official-site (trademark).
 * Koyeb is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KoyebIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32" {...props}><path fill="#121212" d="m17.145 7.778 16.165 9.308V9.318L17.134 0 1 9.329v7.777z" /><path fill="#121212" d="m30.725 26.446 2.585-1.52v-4.769L17.134 10.83 1 20.157v4.789l2.586 1.5 13.548-7.84z" /><path fill="#121212" d="M17.145 29.632 21.25 32l6.744-3.879-10.86-6.267L6.317 28.12 13.06 32z" /></svg>;

export function KoyebIconLogo({
  title = "Koyeb",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KoyebIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KoyebIconLogo;
