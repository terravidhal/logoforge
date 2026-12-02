/**
 * WebdriverIO logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/webdriverio) · Artwork: official-github (trademark).
 * WebdriverIO is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const WebdriverioIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" {...props}><g fill="none" fillRule="evenodd"><rect width={64} height={64} fill="#ea5906" rx={5} /><path fill="#fff" d="M8 16v32H6V16zm35 0c8.837 0 16 7.163 16 16s-7.163 16-16 16-16-7.163-16-16 7.163-16 16-16m-16 0L14.106 48h-2.107l12.895-32zm16 2c-7.732 0-14 6.268-14 14s6.268 14 14 14 14-6.268 14-14-6.268-14-14-14" /></g></svg>;

export function WebdriverioIconLogo({
  title = "WebdriverIO",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <WebdriverioIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default WebdriverioIconLogo;
