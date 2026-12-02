/**
 * Telegram logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/telegram) · Artwork: official-site (trademark).
 * Telegram is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TelegramIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" {...props}><defs><linearGradient id="telegram-official-icon-a-official-icon" x1="50%" x2="50%" y1="0%" y2="99.258%"><stop offset="0%" stopColor="#2aabee" /><stop offset="100%" stopColor="#229ed9" /></linearGradient></defs><g fill="none"><circle cx={64} cy={64} r={64} fill="url(#telegram-official-icon-a-official-icon)" /><path fill="#fff" d="M28.97 63.324q27.986-12.192 37.323-16.076c17.774-7.393 21.467-8.677 23.874-8.72.53-.009 1.713.122 2.48.745.648.525.826 1.235.911 1.733s.191 1.633.107 2.52c-.963 10.12-5.13 34.677-7.25 46.012-.898 4.796-2.664 6.404-4.375 6.561-3.716.342-6.538-2.456-10.138-4.815-5.633-3.693-8.815-5.991-14.283-9.594-6.319-4.164-2.222-6.453 1.379-10.193.942-.98 17.318-15.874 17.634-17.225.04-.169.077-.799-.297-1.131-.375-.333-.927-.22-1.325-.129q-.848.192-26.996 17.843-3.831 2.631-6.94 2.564c-2.286-.05-6.681-1.292-9.95-2.354-4.007-1.303-7.193-1.992-6.915-4.205q.216-1.728 4.761-3.536" /></g></svg>;

export function TelegramIconLogo({
  title = "Telegram",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TelegramIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TelegramIconLogo;
