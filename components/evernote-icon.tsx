/**
 * Evernote logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/evernote) · Artwork: official-site (trademark).
 * Evernote is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const EvernoteIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 112 112" {...props}><path fill="#00a82d" fillRule="evenodd" d="M46.063 21.89a10.454 10.454 0 0 1 14.886-.217L62.6 23.3h2.2c12.247 0 22.175 9.928 22.175 22.175v23.878h-.013c-.002 9.291-2.27 15.377-7.076 19.325-6.178 5.791-18.149 6.332-25.1.772-2.733-2.187-4.545-4.634-6.475-8.881l10.946-4.176c.375.82 1.082 2.178 2.22 3.404 2.33 2.509 7.222 2.521 9.141.772 4.634-4.222.67-11.215-7.485-11.215l-16.54-.001c-10.745 0-19.66-7.838-21.339-18.108l.005.007c-.927-6.178.965-8.131 4.667-8.132h10.028c8.212 0 10.441-3.44 10.441-9.626V30.32H48.91s-.198 1.631-.8 3.172c-1.274 3.264-2.502 5.626-7.296 5.626-2.152 0-4.303-.005-6.454-.006q-2.4-.002-4.797.007l3.141-3.28zm24.758 28.562c-2.919 0-5.286 1.929-5.286 4.308h10.573c0-2.38-2.367-4.308-5.287-4.308" clipRule="evenodd" /></svg>;

export function EvernoteIconLogo({
  title = "Evernote",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <EvernoteIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default EvernoteIconLogo;
