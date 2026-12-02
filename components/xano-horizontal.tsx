/**
 * Xano logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/xano) · Artwork: official-site (trademark).
 * Xano is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const XanoHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 82 19" {...props}><path fill="#000b22" d="M34.998.95c.316.245.58.55.776.896l9.718 16.035a.25.25 0 0 1-.214.38h-4.57a.5.5 0 0 1-.43-.243l-2.04-3.4-7.385-.016a.25.25 0 0 1-.216-.375l1.557-2.676a.25.25 0 0 1 .216-.125h3.93L33.615 6.88l-6.05 10.19a.25.25 0 0 1-.385.054l-2.892-2.713a.25.25 0 0 1-.043-.312L31.65 1.835c.198-.348.466-.652.787-.893a2.13 2.13 0 0 1 1.28-.4c.46-.01.911.134 1.28.407m20.266 10.134V.88a.25.25 0 0 1 .25-.25h3.812a.25.25 0 0 1 .25.25v15.1c0 .724-.198 1.317-.59 1.76a2.1 2.1 0 0 1-1.621.717c-.68 0-1.304-.279-1.86-.829l-9.812-9.8v7.361c0 .253-.332.346-.463.13l-3.783-6.225a.45.45 0 0 1-.066-.233V3.039a2.6 2.6 0 0 1 .583-1.745 2.13 2.13 0 0 1 1.67-.73c.326 0 .648.07.943.207.31.15.592.353.831.6zM80.87 5.892a7.8 7.8 0 0 0-1.788-2.734 7.9 7.9 0 0 0-2.753-1.775 9.5 9.5 0 0 0-3.48-.626h-3.883a9.2 9.2 0 0 0-3.39.613 8.2 8.2 0 0 0-2.735 1.754 7.9 7.9 0 0 0-1.815 2.735 9.3 9.3 0 0 0-.647 3.488 9.6 9.6 0 0 0 .639 3.507 8.5 8.5 0 0 0 1.8 2.835 8.5 8.5 0 0 0 2.732 1.887 8.45 8.45 0 0 0 3.42.691h3.883a8.46 8.46 0 0 0 4.866-1.446 8.37 8.37 0 0 0 3.142-3.963 9.6 9.6 0 0 0 .638-3.507 9.3 9.3 0 0 0-.63-3.46m-8.018 7.957h-3.886a4.2 4.2 0 0 1-1.66-.327 3.9 3.9 0 0 1-1.3-.893 4.1 4.1 0 0 1-.86-1.377 4.9 4.9 0 0 1-.318-1.776 4.8 4.8 0 0 1 .316-1.771c.193-.5.485-.957.857-1.344.368-.377.81-.675 1.298-.877a4.3 4.3 0 0 1 1.666-.308h3.887a4.4 4.4 0 0 1 1.703.32 3.85 3.85 0 0 1 2.183 2.223 4.8 4.8 0 0 1 .318 1.762 4.9 4.9 0 0 1-.318 1.776 4.05 4.05 0 0 1-.866 1.37 4 4 0 0 1-1.325.897 4.3 4.3 0 0 1-1.695.325" /><path fill="url(#xano-official-lockup-horizontal-a-official-lockup-horizontal)" d="M19.302.76h6.9a.25.25 0 0 1 .17.433L18.469 8.62a.25.25 0 0 1-.343 0l-3.488-3.279a.25.25 0 0 1 0-.364L18.994.882a.45.45 0 0 1 .308-.122" /><path fill="url(#xano-official-lockup-horizontal-b-official-lockup-horizontal)" d="M19.322 18.261h6.88a.25.25 0 0 0 .17-.432L18.469 10.4a.25.25 0 0 0-.343 0l-3.488 3.28a.25.25 0 0 0 0 .363l4.343 4.081a.5.5 0 0 0 .342.136" /><path fill="#000b22" d="M8.353.896A.5.5 0 0 0 8.01.761H1.131a.25.25 0 0 0-.171.432L9.81 9.51.96 17.83a.25.25 0 0 0 .171.432h6.88a.5.5 0 0 0 .342-.136l8.995-8.45a.225.225 0 0 0 0-.327z" /><defs><linearGradient id="xano-official-lockup-horizontal-a-official-lockup-horizontal" x1={22.875} x2={16.5} y1={1.5} y2={7.25} gradientUnits="userSpaceOnUse"><stop stopColor="#0b5aff" /><stop offset={1} stopColor="#073699" /></linearGradient><linearGradient id="xano-official-lockup-horizontal-b-official-lockup-horizontal" x1={22.875} x2={16.5} y1={17.521} y2={11.771} gradientUnits="userSpaceOnUse"><stop stopColor="#0b5aff" /><stop offset={1} stopColor="#073699" /></linearGradient></defs></svg>;

export function XanoHorizontalLogo({
  title = "Xano",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <XanoHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default XanoHorizontalLogo;
