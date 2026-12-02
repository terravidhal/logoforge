/**
 * GoCD logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/gocd) · Artwork: official-github (Apache-2.0).
 * GoCD is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GocdIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 14.4 18" {...props}><path d="M1.8 18c-.3 0-.6-.1-.8-.2-.6-.3-1-.9-1-1.6V9c0-1 .8-1.8 1.8-1.8S3.6 8 3.6 9v3.8L9.4 9 .8 3.3C0 2.7-.2 1.6.3.8.9 0 2-.2 2.8.3l10.8 7.2c.5.3.8.9.8 1.5s-.3 1.2-.8 1.5L2.8 17.7c-.3.2-.7.3-1 .3" style={{
    fill: "#94399e"
  }} /></svg>;

export function GocdIconLogo({
  title = "GoCD",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GocdIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GocdIconLogo;
