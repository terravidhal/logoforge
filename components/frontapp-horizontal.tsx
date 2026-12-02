/**
 * Front logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/frontapp) · Artwork: official-site (trademark).
 * Front is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FrontappHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 497 205" {...props}><g clipPath="url(#frontapp-official-lockup-horizontal-a-official-lockup-horizontal)"><g clipPath="url(#frontapp-official-lockup-horizontal-b-official-lockup-horizontal)"><path fill="#a857f1" d="M55.484 147.908h30.339V87.896h60.489V57.682H55.484z" /><path fill="#a857f1" d="M120.146 149.713c15.116 0 27.369-12.254 27.369-27.369s-12.253-27.369-27.369-27.369-27.368 12.254-27.368 27.369 12.253 27.369 27.368 27.369" /><path fill="#0d1d39" d="M423.745 146.651q-8.383 0-12.897-4.422-4.42-4.422-4.421-12.897v-26.714h-11.331V87.05h11.331V66.784h18.884V87.05h16.121v15.568h-16.121v22.753q0 2.856 1.474 4.33t4.329 1.474h10.318v15.476zM332.542 87.05h17.134v4.974q2.947-3.225 7.185-4.975 4.33-1.842 9.58-1.934 5.16-.092 9.673 1.75t7.83 5.159q3.317 3.408 5.067 8.382 1.842 4.882 1.842 11.976v34.268h-18.977v-32.334q0-3.684-.737-5.711-.644-2.119-2.118-3.593-2.671-2.579-7.278-2.579-4.605 0-7.277 2.579-1.566 1.474-2.303 3.593-.645 2.027-.645 5.711v32.334h-18.976zm-39.913 61.166q-9.305 0-16.95-4.145-7.554-4.053-11.976-11.331-4.329-7.185-4.329-15.936t4.329-16.029q4.422-7.277 11.976-11.422 7.646-4.238 16.95-4.238t16.857 4.238q7.647 4.144 11.976 11.422t4.329 16.029-4.329 15.936q-4.329 7.278-11.976 11.331-7.553 4.145-16.857 4.145m0-16.765q3.869 0 6.909-1.935 3.132-1.934 4.882-5.25 1.75-3.317 1.75-7.462 0-4.146-1.75-7.462t-4.882-5.158q-3.04-1.935-6.909-1.935-3.961 0-7.093 1.935-3.04 1.842-4.791 5.158-1.75 3.316-1.75 7.462 0 4.145 1.75 7.462 1.75 3.316 4.883 5.25t7.001 1.935M217.347 87.05h17.042v7.092q3.04-3.777 7.277-5.803 4.33-2.027 9.304-2.027 3.225 0 6.264.553v17.871q-2.21-.83-6.08-.829-6.817 0-10.777 4.145-2.12 2.119-3.225 5.159-1.013 3.039-1.013 7.83v25.609h-18.792zM163.01 56.742h48.271v17.964h-28.834V92.3h28.281v17.319h-28.281v37.031H163.01z" /></g></g><defs><clipPath id="frontapp-official-lockup-horizontal-a-official-lockup-horizontal"><path fill="#fff" d="M.528.863h496.464V204.85H.528z" /></clipPath><clipPath id="frontapp-official-lockup-horizontal-b-official-lockup-horizontal"><path fill="#fff" d="M55.484 57.682h400.524v92.03H55.484z" /></clipPath></defs></svg>;

export function FrontappHorizontalLogo({
  title = "Front",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FrontappHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FrontappHorizontalLogo;
