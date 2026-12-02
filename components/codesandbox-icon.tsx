/**
 * CodeSandbox logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/codesandbox) · Artwork: official-github (other).
 * CodeSandbox is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CodesandboxIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 683 683" {...props}><path fill="#151515" fillRule="evenodd" d="M83 83h516v516H83zm463.227 52.773v410.454H135.773V135.773z" clipRule="evenodd" /></svg>;

export function CodesandboxIconLogo({
  title = "CodeSandbox",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CodesandboxIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CodesandboxIconLogo;
