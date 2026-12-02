/**
 * Mastodon logo — Icon · mono (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/mastodon) · Artwork: official-github (trademark).
 * Mastodon is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MastodonIconMonoLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 79 75" {...props}><path fill="currentColor" d="M63 45.3v-20c0-4.1-1-7.3-3.2-9.7-2.1-2.4-5-3.7-8.5-3.7-4.1 0-7.2 1.6-9.3 4.7l-2 3.3-2-3.3c-2-3.1-5.1-4.7-9.2-4.7-3.5 0-6.4 1.3-8.6 3.7-2.1 2.4-3.1 5.6-3.1 9.7v20h8V25.9c0-4.1 1.7-6.2 5.2-6.2 3.8 0 5.8 2.5 5.8 7.4v10.6H44V27.1c0-4.9 1.9-7.4 5.8-7.4 3.5 0 5.2 2.1 5.2 6.2v19.4zm11.7-28.7c.6 6 .1 15.7.1 17.3 0 .5-.1 4.8-.1 5.3-.7 11.5-8 16-15.6 17.5h-.3c-4.9 1-10 1.2-14.9 1.4h-3.6c-4.8 0-9.7-.6-14.4-1.7h-.2v.1c.1 1.6.4 3.1 1 4.5.6 1.7 2.9 5.7 11.4 5.7 5 0 9.9-.6 14.8-1.7h.1v.1c.1 0 .1 0 .1.1v5.6s0 .1-.1.1v.1c-1.6 1.1-3.7 1.7-5.6 2.3-.8.3-1.6.5-2.4.7-7.5 1.7-15.4 1.3-22.7-1.2-6.8-2.4-13.8-8.2-15.5-15.2-.9-3.8-1.6-7.6-1.9-11.5-.6-5.8-.6-11.7-.8-17.5-.2-4.1-.1-8.6.8-12.6C6.7 7.9 14.1 2.2 22.3 1c1.4-.2 4.1-1 16.5-1h.1c12.5 0 17.8.8 19.2 1 8.4 1.2 15.5 7.5 16.6 15.6" /></svg>;

export function MastodonIconMonoLogo({
  title = "Mastodon",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MastodonIconMonoLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MastodonIconMonoLogo;
