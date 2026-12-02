/**
 * Statuspage logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/statuspage) · Artwork: official-site (trademark).
 * Statuspage is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const StatuspageIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 48 48" {...props}><path fill="#ffc716" d="M0 12C0 5.373 5.373 0 12 0h24c6.627 0 12 5.373 12 12v24c0 6.627-5.373 12-12 12H12C5.373 48 0 42.627 0 36z" /><path fill="#101214" d="M23.844 19.795c-3.695 0-7.29 1.67-10.225 4.252q-.456.456-.911.456c-.254 0-.507-.152-.71-.405l-3.694-4.353C8.1 19.492 8 19.238 8 19.036c0-.304.152-.557.456-.86C12.91 14.227 18.326 12 23.844 12c5.517 0 10.934 2.227 15.388 6.176.304.303.456.556.456.86 0 .202-.102.456-.304.709l-3.695 4.353c-.203.253-.456.405-.71.405q-.454 0-.91-.456c-2.936-2.581-6.53-4.252-10.225-4.252m0 16.3c-4.1 0-7.441-3.341-7.441-7.39 0-4.05 3.34-7.391 7.44-7.391s7.442 3.29 7.442 7.39-3.341 7.39-7.441 7.39" /></svg>;

export function StatuspageIconLogo({
  title = "Statuspage",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <StatuspageIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default StatuspageIconLogo;
