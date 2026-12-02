/**
 * Remix logo — Wordmark · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/remix) · Artwork: official-site (trademark).
 * Remix is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const RemixWordmarkDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1280 126" {...props}><g clipPath="url(#remix-official-wordmark-dark-a-official-wordmark-dark)"><path fill="#dee2e6" d="m237.117.143-.003.003v.003c33.132 0 56.02 14.869 51.127 33.212l-3.315 12.42c-4.894 18.342-35.716 33.211-68.848 33.211h-3.39l69.594 45.635H170.547l-56.258-43.426a13.96 13.96 0 0 0-7.538-2.21H12.704l8.862-33.214h164.727c6.193 0 11.958-2.781 12.874-6.211h.003c.915-3.43-3.366-6.211-9.562-6.211H24.88L33.74.143zM90.877 90.455c3.12 0 5.394 2.973 4.586 6.001l-7.514 28.167H.531l9.115-34.168z" /></g><path fill="#dee2e6" d="M895.661 125.247 928.962.977h87.928l-33.509 124.27zM564.053.977h284.685c38.174 0 64.572 17.057 58.886 38.175l-23.148 86.095h-87.72l11.98-44.47 6.904-25.381 2.639-9.747c1.625-6.294-6.294-11.574-17.869-11.574h-24.975c-.203 1.624-.203 3.249-.813 5.076l-22.945 86.096h-87.923l11.98-44.47 6.904-25.381 2.64-9.747c1.624-6.294-6.295-11.574-17.869-11.574h-24.367l-24.57 91.172h-87.72zM1147.53 21.54l30.19-19.811h101.98l-92.5 60.7 60.08 61.925H1145.3l-20.41-21.034-32.05 21.034H990.856l94.364-61.924-58.89-60.701h101.98zM391.163.977h162.669L545.1 34.075H403.165l-.267.002h-20.493l-3.238 12.358h.044l-.007.027h162.445l-8.731 33.3H370.269l-.203 1.016c-1.827 6.295 6.092 11.371 17.666 11.371h141.734l-8.935 33.098H339.405c-38.175 0-64.571-17.057-58.886-37.972l12.792-48.124a25 25 0 0 1 1.087-3.165l9.173-35.01z" /><defs><clipPath id="remix-official-wordmark-dark-a-official-wordmark-dark"><path fill="#fff" d="M0 .05h289.012v125.197H0z" /></clipPath></defs></svg>;

export function RemixWordmarkDarkLogo({
  title = "Remix",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <RemixWordmarkDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default RemixWordmarkDarkLogo;
