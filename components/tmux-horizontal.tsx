/**
 * tmux logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/tmux) · Artwork: official-github (other).
 * tmux is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TmuxHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 608 160" {...props}><g fill="none" fillRule="evenodd"><path fill="#1bb91f" d="M0 116h160v28.996c0 8.287-6.722 15.004-14.998 15.004H14.998C6.715 160 0 153.293 0 144.996zm0 0h160v30H0z" /><path fill="#3c3c3c" d="M83 70V0h-6v146h6V76h77v-6zM0 15.006C0 6.72 6.722 0 14.998 0h130.004C153.285 0 160 6.725 160 15.006V146H0z" /><path fill="#1bb91f" d="M241.773 147.835q-16.378 0-24.65-8.603t-8.271-25.476v-51.78H189v-14.89h19.852V14h16.543v33.086h36.395v14.89h-36.395v51.945q0 9.76 4.798 14.31 4.797 4.55 12.572 4.55 3.64 0 8.107-.828 4.466-.827 9.098-2.481l3.309 14.558q-5.625 1.985-11.001 2.895-5.377.91-10.505.91m52.93-1.49h-16.544V47.087h16.543V63.63s10.064-9.926 14.972-13.235q7.362-4.963 17.288-4.963 8.767 0 14.971 4.88t8.85 13.318s11.14-9.926 16.213-13.235q7.61-4.963 18.032-4.963 11.58 0 18.529 8.52t6.948 22.912v69.482h-16.543V79.51q0-9.926-3.805-14.144-3.805-4.22-10.919-4.219-7.113 0-14.144 4.301t-12.49 11.415v69.482H336.06V79.51q0-9.926-3.805-14.144-3.804-4.22-10.918-4.219t-14.144 4.301q-7.032 4.302-12.49 11.415zm144.247-7.61q-8.767-9.263-8.767-24.649v-67h16.543v63.692q0 10.587 4.963 16.047 4.962 5.46 14.558 5.459 7.61 0 15.137-4.384t14.971-12.986V47.086H512.9v99.26h-16.544v-16.544s-11.221 9.926-16.46 13.235Q472.037 148 462.276 148q-14.557 0-23.326-9.264m149.708 7.61-24.153-37.387-22.664 37.388h-18.363l33.086-49.795-31.928-49.465h18.528l22.995 35.734 23.326-35.734h18.363l-33.417 48.472 32.755 50.788z" /></g></svg>;

export function TmuxHorizontalLogo({
  title = "tmux",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TmuxHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TmuxHorizontalLogo;
