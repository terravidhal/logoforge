/**
 * 1Password logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/1password) · Artwork: official-site (trademark).
 * 1Password is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const Logo1passwordIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" {...props}><g clipPath="url(#1password-official-icon-dark-a-official-icon-dark)"><path fill="#fffefb" fillRule="evenodd" d="M16 8A8 8 0 1 0 0 8a8 8 0 0 0 16 0M6.532 3.494c-.051.1-.051.23-.051.49v2.054c0 .065 0 .098.008.128q.012.04.036.074a.5.5 0 0 0 .093.087l.54.438c.06.05.091.074.102.104a.1.1 0 0 1 0 .08c-.01.03-.041.055-.102.105l-.54.438a.5.5 0 0 0-.093.087.2.2 0 0 0-.036.074c-.008.03-.008.062-.008.127v4.236c0 .26 0 .39.05.49a.46.46 0 0 0 .204.203c.1.05.23.05.49.05h1.55c.26 0 .39 0 .49-.05a.46.46 0 0 0 .203-.203c.051-.1.051-.23.051-.49V9.962c0-.065 0-.098-.008-.128a.2.2 0 0 0-.036-.074.5.5 0 0 0-.093-.087l-.54-.438c-.06-.05-.091-.074-.102-.104a.12.12 0 0 1 0-.08c.011-.03.041-.055.102-.105l.54-.438a.5.5 0 0 0 .093-.087.2.2 0 0 0 .036-.074c.008-.03.008-.062.008-.127V3.984c0-.26 0-.39-.05-.49a.47.47 0 0 0-.204-.203c-.1-.05-.23-.05-.49-.05h-1.55c-.26 0-.39 0-.49.05a.47.47 0 0 0-.203.203" clipRule="evenodd" /></g><defs><clipPath id="1password-official-icon-dark-a-official-icon-dark"><path fill="#fff" d="M0 0h16v16H0z" /></clipPath></defs></svg>;

export function Logo1passwordIconDarkLogo({
  title = "1Password",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <Logo1passwordIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default Logo1passwordIconDarkLogo;
