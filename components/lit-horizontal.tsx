/**
 * Lit logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/lit) · Artwork: official-site (trademark).
 * Lit is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const LitHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 425 200" {...props}><view viewBox="-132.5 0 160 200" /><view viewBox="332.5 127.5 185 122" /><symbol id="lit-official-lockup-horizontal-a-official-lockup-horizontal" viewBox="240 78 185 122"><path fill="var(--lit-logo-text-color, black)" d="M394.5 78v28.8H425v15.6h-30.5V158c0 3.6.1 7.2.5 10.3.8 5.3 4 10.5 8.4 12.5 5.7 2.6 9.7 2.1 21.6 1.7l-2.9 17.2c-.8.4-4 .3-7 .3-7 0-33.4 2.5-38.8-24.7-.9-4.7-.7-9.5-.7-16.9v-35.8H362l.2-15.9h13.4V78zm-51.7 28.7v91.5H324v-91.5zm0-28.7v16.3h-19V78zm-83.6 102.2h48.2l-18 18H240V78h19.2z" /></symbol><symbol id="lit-official-lockup-horizontal-b-official-lockup-horizontal" viewBox="0 0 160 200"><path fill="var(--lit-logo-dark-cyan, #00e8ff)" d="m40 120 20-60 90 90-30 50-40-40H60" /><path fill="var(--lit-logo-dark-blue, #283198)" d="M80 160V80l40-40v80M0 160l40 40v-80H20" /><path fill="var(--lit-logo-blue, #324fff)" d="M40 120V40L80 0v80m40 120v-80l40-40v80M0 160V80l40 40" /><path fill="var(--lit-logo-cyan, #0ff)" d="M40 200v-80l40 40" /></symbol><use x={332.5} y={127.5} href="#lit-official-lockup-horizontal-a-official-lockup-horizontal" transform="scale(.61)" /><use x={-132.5} href="#lit-official-lockup-horizontal-b-official-lockup-horizontal" /></svg>;

export function LitHorizontalLogo({
  title = "Lit",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <LitHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default LitHorizontalLogo;
