/**
 * Sourcegraph logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/sourcegraph) · Artwork: official-github (Apache-2.0).
 * Sourcegraph is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SourcegraphIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 53.4 55.5" {...props}><path d="M39.3 10.2c.7-.6 1.5-1 2.4-1.1 1.7-.3 3.6.3 4.8 1.7 1.8 2.2 1.6 5.4-.6 7.2l-7.6 6.5-5.6-2-2.1-.7-3.5-1.2 2.8-2.4 1.7-1.4zM13.9 45.3c-.7.6-1.5 1-2.4 1.1-1.7.3-3.6-.3-4.8-1.7-1.8-2.2-1.6-5.4.6-7.2l7.6-6.5 5.6 2 2.1.7L26 35l-2.8 2.4-1.7 1.4zm3.8-37.4c-.5-2.8 1.3-5.5 4.1-6s5.5 1.3 6 4.1l1.8 9.8-4.5 3.8-5.6-2zm17.8 39.6c.5 2.8-1.3 5.5-4.1 6s-5.5-1.3-6-4.1l-1.8-9.8 4.5-3.8 5.6 2zm15.8-11c-.6 1.8-2.2 3-3.9 3.3-.9.2-1.8.1-2.6-.2l-9.4-3.3-2.1-.7-3.5-1.2-2.1-.7-5.6-2-2.1-.9-3.5-1.2-2.1-.7L5 25.5c-2.7-.9-4-3.9-3.1-6.5.6-1.8 2.2-3 3.9-3.3.9-.2 1.8-.1 2.6.2l9.4 3.3 2.1.7 3.5 1.2 2.1.7 5.6 2 2.1.7 3.5 1.2 2.1.7 9.4 3.3c2.7 1.2 4.1 4.1 3.1 6.8" style={{
    fill: "#fff"
  }} /></svg>;

export function SourcegraphIconDarkLogo({
  title = "Sourcegraph",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SourcegraphIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SourcegraphIconDarkLogo;
