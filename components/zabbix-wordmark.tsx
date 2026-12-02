/**
 * Zabbix logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/zabbix) · Artwork: official-site (trademark).
 * Zabbix is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ZabbixWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 137 36" {...props}><g clipPath="url(#zabbix-official-wordmark-a-official-wordmark)"><path fill="#d40000" d="M136.977.046H0V36h136.977z" /><path fill="#fff" d="M5.456 30.514v-3.108L19.086 8.89H5.455V5.486h18.287v3.108L10.112 27.11h13.63v3.405zm20.684 0 9.497-25.028h3.927l9.497 25.028h-4.224l-2.214-5.851H32.304l-2.215 5.851h-3.972zm7.442-9.28h7.74l-3.858-10.788zm18.858 9.28V5.51h9.565c2.877 0 4.977.617 6.324 1.851 1.347 1.211 2.032 2.834 2.032 4.823 0 1.988-.343 2.4-1.028 3.314s-1.598 1.554-2.716 1.966c1.483.343 2.648 1.005 3.492 2.034.89 1.006 1.325 2.309 1.325 3.932s-.297 2.605-.89 3.68c-.594 1.051-1.553 1.874-2.854 2.491-1.279.594-2.968.891-5.023.891H52.44zm3.926-3.383h6.004c1.986 0 3.31-.343 4.041-1.005.73-.663 1.096-1.623 1.096-2.903s-.365-2.24-1.096-2.926c-.73-.709-2.1-1.074-4.064-1.074H56.39v7.908zm0-11.04h5.32c1.803 0 3.036-.343 3.72-1.005.685-.663 1.028-1.555 1.028-2.652s-.343-1.988-1.027-2.605c-.662-.618-1.895-.938-3.722-.938h-5.319zm19.862 14.423V5.51h9.566c2.876 0 4.976.617 6.323 1.851 1.347 1.211 2.032 2.834 2.032 4.823 0 1.988-.342 2.4-1.027 3.314s-1.598 1.554-2.717 1.966c1.484.343 2.648 1.005 3.493 2.034.89 1.006 1.324 2.309 1.324 3.932s-.297 2.605-.89 3.68c-.594 1.051-1.553 1.874-2.854 2.491-1.278.594-2.968.891-5.022.891H76.228zm3.927-3.383h6.004c1.986 0 3.31-.343 4.04-1.005.731-.663 1.097-1.623 1.097-2.903s-.366-2.24-1.096-2.926c-.73-.709-2.1-1.074-4.064-1.074h-5.959v7.908zm0-11.04h5.319c1.803 0 3.036-.343 3.721-1.005.685-.663 1.028-1.555 1.028-2.652s-.343-1.988-1.028-2.605c-.662-.618-1.895-.938-3.721-.938h-5.32v7.2m20.684 14.423V5.51h3.927v25.028h-3.927zm8.607 0 8.675-12.937-8.31-12.091h4.383l6.324 9.12 6.392-9.12h4.247l-8.287 12 8.629 13.005h-4.452l-6.597-10.125-6.667 10.125h-4.337z" /></g><defs><clipPath id="zabbix-official-wordmark-a-official-wordmark"><path fill="#fff" d="M0 0h137v36H0z" /></clipPath></defs></svg>;

export function ZabbixWordmarkLogo({
  title = "Zabbix",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ZabbixWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ZabbixWordmarkLogo;
