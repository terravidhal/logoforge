/**
 * TYPO3 logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/typo3) · Artwork: official-site (trademark).
 * TYPO3 is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const Typo3HorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108.3 29" {...props}><path d="M21.4 19.8c-.4.1-.8.2-1.2.2-3.6 0-9-12.8-9-17s.4-2.1.9-2.5C7.7 1 2.3 2.6.6 4.7Q0 5.45 0 7.1c0 6.6 7 21.7 12 21.7s6.2-3.8 9.4-8.9ZM19.1 0c4.6 0 9.2.7 9.2 3.3 0 5.3-3.4 11.7-5 11.7-3 0-6.8-8.5-6.8-12.7S17.2 0 19.2 0Z" style={{
    fill: "#ff8700"
  }} /><path d="M43.8 9.4v19.4h-2.7V9.4h-4.8V7h12.3v2.4zM58 18.7v10.1h-2.8V18.7L49.6 7h3l4.1 9.1L60.8 7h2.8zm14.2 1.9h-2.6v8.2h-2.7V7s2.7-.2 5.2-.2c4.7 0 6.1 2.9 6.1 6.8s-1.6 7-6 7M72.5 9c-1.7 0-2.9.2-2.9.2v9.1h2.9c1.7 0 3-1.2 3-4.5 0-3.1-.8-4.7-3-4.7Zm15.8 20c-5.1 0-6.5-3.7-6.5-11.4s1.4-10.9 6.5-10.9 6.5 3.5 6.5 10.9S93.4 29 88.3 29m0-19.9c-2.8 0-3.7 1.9-3.7 8.7s.9 8.9 3.7 8.9 3.7-2.2 3.7-8.9-.9-8.7-3.7-8.7M103.1 29c-1.5 0-3.8-.5-4.1-.5v-2.3c.7.2 2.7.5 4 .5s2.6-1.3 2.6-3.7-.5-4.3-2.7-4.3h-2.5v-2.3h2.2c2.5 0 2.6-2.6 2.6-3.8 0-2.5-.8-3.5-2.3-3.5s-2.9.3-3.8.5V7.3c.3 0 2.2-.5 3.8-.5 3.2 0 5 1.4 5 6s-.7 4-2.4 4.5c2 .3 2.7 2.3 2.7 5.3 0 4.6-1.8 6.4-5.2 6.4Z" style={{
    fill: "#fff"
  }} /></svg>;

export function Typo3HorizontalDarkLogo({
  title = "TYPO3",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <Typo3HorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default Typo3HorizontalDarkLogo;
