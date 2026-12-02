/**
 * Koyeb logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/koyeb) · Artwork: official-site (trademark).
 * Koyeb is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KoyebIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 33" {...props}><path fill="#fff" d="m17.145 8.778 16.165 9.308v-7.768L17.134 1 1 10.329v7.777z" /><path fill="#fff" d="m30.725 27.446 2.585-1.52v-4.769L17.134 11.83 1 21.157v4.789l2.586 1.5 13.548-7.84z" /><path fill="#fff" d="M17.145 30.632 21.25 33l6.744-3.879-10.86-6.267L6.317 29.12 13.06 33z" /></svg>;

export function KoyebIconDarkLogo({
  title = "Koyeb",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KoyebIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KoyebIconDarkLogo;
