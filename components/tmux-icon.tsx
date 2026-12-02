/**
 * tmux logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/tmux) · Artwork: official-github (other).
 * tmux is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TmuxIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" {...props}><g fill="none" fillRule="evenodd"><path fill="#1bb91f" d="M0 116h160v28.996c0 8.287-6.722 15.004-14.998 15.004H14.998C6.715 160 0 153.293 0 144.996zm0 0h160v30H0z" /><path fill="#3c3c3c" d="M83 70V0h-6v146h6V76h77v-6zM0 15.006C0 6.72 6.722 0 14.998 0h130.004C153.285 0 160 6.725 160 15.006V146H0z" /></g></svg>;

export function TmuxIconLogo({
  title = "tmux",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TmuxIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TmuxIconLogo;
