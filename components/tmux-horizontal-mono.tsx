/**
 * tmux logo — Lockup horizontal · mono (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/tmux) · Artwork: official-github (other).
 * tmux is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TmuxHorizontalMonoLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 608 160" {...props}><g fill="#3c3c3c" fillRule="evenodd"><path d="M2 144.996C2 152.185 7.816 158 14.998 158h130.004c7.174 0 12.998-5.824 12.998-13.004m2 0c0 8.287-6.722 15.004-14.998 15.004H14.998C6.715 160 0 153.293 0 144.996M2 146l-2-2h160l-2 2m2 0H0" /><path d="M83 70V0h-6v146h6V76h77v-6zM0 15.006C0 6.72 6.722 0 14.998 0h130.004C153.285 0 160 6.725 160 15.006V146H0zM242 148c-11.146-.165-19.362-3.033-24.877-8.768-5.514-5.735-8.271-14.227-8.123-25.476V62h-20V47h20V14h16v33l37 .086v14.89L225 62v51.921c.395 6.507 1.994 11.277 5.193 14.31q4.797 4.55 12.572 4.55 3.64 0 8.107-.828 4.466-.827 9.098-2.481l3.309 14.558q-5.625 1.985-11.001 2.895-5.377.91-10.505.91zm53-2h-16.84L278 47.086h17V63.63s9.766-9.926 14.674-13.235q7.362-4.963 17.288-4.963 8.767 0 14.971 4.88t8.85 13.318s11.14-9.926 16.213-13.235q7.61-4.963 18.032-4.963 11.58 0 18.529 8.52c4.632 5.68 6.948 13.317 6.443 22.908V146h-16l-.038-66.489q0-9.926-3.805-14.144-3.805-4.22-10.919-4.219-7.113 0-14.144 4.301c-4.688 2.868-8.85 6.673-12.094 11.415V146h-16.94V79.511q0-9.926-3.805-14.144-3.804-4.22-10.918-4.219t-14.144 4.301A41.1 41.1 0 0 0 295 76.864zm143.95-7.264c-5.845-6.176-8.767-14.393-8.95-24.736V47h17v63.78c-.274 7.056 1.38 12.405 4.689 16.045q4.962 5.46 14.558 5.459 7.61 0 15.137-4.384c5.018-2.923 10.008-7.251 14.616-12.986V47.086L513 47l-.101 99H496v-16.198s-10.866 9.926-16.105 13.235Q472.037 148 462.276 148q-14.557 0-23.326-9.264M588.658 146l-24.153-37.042L541.84 146h-18.363l33.086-49.45L524.636 47h18.528l22.995 35.82L589.485 47h18.363l-33.417 48.558L607.186 146z" /></g></svg>;

export function TmuxHorizontalMonoLogo({
  title = "tmux",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TmuxHorizontalMonoLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TmuxHorizontalMonoLogo;
