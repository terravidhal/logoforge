/**
 * Riot logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/riotjs) · Artwork: official-site (MIT).
 * Riot is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RiotjsHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 395 108" {...props}><path fill="#ed1846" d="M213.618 44.78v-.181c0-6.51-1.995-11.212-5.799-15.01-4.439-4.43-11.597-7.233-22.832-7.233H154v63.288h21.202V67.562h4.53l11.959 18.082h24.19l-14.767-21.516c7.7-3.708 12.504-10.127 12.504-19.349m-21.111 1.536c0 3.888-3.081 6.148-8.155 6.148h-9.15V40.076h9.242c4.892 0 8.063 1.99 8.063 6.06zm34.6 39.328h21.199V22.356h-21.199zM295.323 21c-19.569 0-34.701 14.646-34.701 33v.181c0 18.353 14.95 32.819 34.52 32.819s34.7-14.646 34.7-33v-.18c0-18.354-14.948-32.82-34.519-32.82m13.139 33.181c0 7.415-5.074 14.104-13.139 14.103-8.153 0-13.319-6.78-13.319-14.284v-.18c0-7.414 5.075-14.105 13.138-14.105 8.155 0 13.32 6.782 13.32 14.285zM335.9 22.356V40.26h18.665v45.384h21.199V40.26h18.665V22.356zM0 1.003C0 .45.448 0 1 0h74.321C95.026 0 110 16.028 110 35.8v3.951a4 4 0 0 1-4 4H89.214c-1.104 0-2-.894-2-1.998v-5.954c0-6.59-5.324-11.933-11.893-11.933H24.786c-.553 0-1 .45-1 1.003v81.525a.97.97 0 0 1-1.001.983C10.113 106.851 0 96.376 0 83.531z" /><path fill="#ed1846" d="M44.607 47.732a.97.97 0 0 0-.98 1.005c.525 12.715 10.965 22.861 23.766 22.861H83.25a3.97 3.97 0 0 1 3.964 3.978v30.818a.97.97 0 0 0 1.001.983C100.887 106.851 111 96.376 111 83.531v-7.955c0-15.378-12.424-27.844-27.75-27.844z" /></svg>;

export function RiotjsHorizontalLogo({
  title = "Riot",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RiotjsHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RiotjsHorizontalLogo;
