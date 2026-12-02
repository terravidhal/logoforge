/**
 * KeystoneJS logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/keystonejs) · Artwork: official-site (trademark).
 * KeystoneJS is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KeystonejsIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 623 623" {...props}><path fill="#fff" fillRule="evenodd" d="M116.812 0C52.299 0 0 52.299 0 116.812v389.375C0 570.701 52.299 623 116.812 623h389.375C570.701 623 623 570.701 623 506.187V116.812C623 52.299 570.701 0 506.187 0zm141.985 383.899v93.085h-83.73V147.765h83.73v141.452h4.335l109.512-141.452h89.891L348.688 293.096l120.463 183.888h-98.332l-83.047-129.817z" clipRule="evenodd" /></svg>;

export function KeystonejsIconDarkLogo({
  title = "KeystoneJS",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KeystonejsIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KeystonejsIconDarkLogo;
