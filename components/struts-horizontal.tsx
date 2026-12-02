/**
 * Struts logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/struts) · Artwork: official-site (Apache-2.0).
 * Struts is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const StrutsHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 210 60" {...props}><path fill="#fff" d="M67 38.1s3.1 3.1 7.4 3.1c2.7 0 5-1.5 5-4.3 0-6.3-14-4.9-14-13.8 0-4.5 3.9-8.1 9.3-8.1s8.2 2.9 8.2 2.9l-1.8 3.4s-2.7-2.5-6.4-2.5c-3.1 0-5.2 1.9-5.2 4.2 0 6 14 4.4 14 13.8 0 4.5-3.4 8.2-9.2 8.2-6.1 0-9.6-3.8-9.6-3.8zm28.9-19H86v-3.5h23.9v3.5H100v25.4h-4.1zm17.9-3.6h8.9c3 0 4.3.2 5.4.7 3 1.1 4.9 4 4.9 7.8 0 3.7-2 6.8-5.2 7.8v.1s.3.4.9 1.3l6.1 11.2h-4.6L124 33h-6.2v11.5h-4.1v-29zm9.8 13.9c3.2 0 5.1-2 5.1-5.2 0-2.1-.8-3.6-2.3-4.5-.8-.4-1.7-.7-4-.7h-4.7v10.4zm15.3-13.9h4.1v18.7c0 4.4 2.9 7 7.3 7 4.5 0 7.4-2.6 7.4-7.1V15.5h4.1v18.7c0 6.4-4.6 10.7-11.4 10.7S139 40.6 139 34.2V15.5zm36.3 3.6h-9.9v-3.5h23.9v3.5h-9.9v25.4h-4.1zm18.3 19s3.1 3.1 7.4 3.1c2.7 0 5-1.5 5-4.3 0-6.3-14-4.9-14-13.8 0-4.5 3.9-8.1 9.3-8.1s8.2 2.9 8.2 2.9l-1.8 3.4s-2.7-2.5-6.4-2.5c-3.1 0-5.2 1.9-5.2 4.2 0 6 14 4.4 14 13.8 0 4.5-3.4 8.2-9.2 8.2-6.1 0-9.6-3.8-9.6-3.8z" /><path fill="#202a5a" d="M49.9 15.3 27 2 2 16v28l25 14 24-14V14.8z" /><path fill="#2c448a" d="m2 16 25 14 24-14L27 2z" /><path fill="#283a79" d="M51 14.8 43 19l-.1 1.8L27 30v28l24-14z" /><path fill="#202a5a" d="M2 16v28l25 14V30z" /><path fill="#3558a7" d="M0 44v-9l27 16v9zm0-28v5l27 16v-5z" /><path fill="#416fb5" d="M53 44v-5l-21.9-9.5L27 32v4.9l13.3 5.9L27 51v9z" /><path fill="#477fc1" d="m40.3 42.8-1.6-.6L27 49 2 35v-1.2L0 35l27 16zM11.8 18 27 9l16 10 8-4.2L27 0 0 16l27 16 4.1-2.5z" /><path fill="#202a5a" d="M42.9 20.8 43 19 27 9l-15.2 9 1.7 1L27 11z" /></svg>;

export function StrutsHorizontalLogo({
  title = "Struts",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <StrutsHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default StrutsHorizontalLogo;
