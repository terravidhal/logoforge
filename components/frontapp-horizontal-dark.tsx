/**
 * Front logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/frontapp) · Artwork: official-site (trademark).
 * Front is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FrontappHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 497 204" {...props}><g clipPath="url(#frontapp-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark)"><g fill="#fff" clipPath="url(#frontapp-official-lockup-horizontal-dark-b-official-lockup-horizontal-dark)"><path d="M54.956 147.045h30.338V87.033h60.49V56.82H54.956z" /><path d="M119.618 148.85c15.116 0 27.369-12.253 27.369-27.369s-12.253-27.369-27.369-27.369-27.369 12.254-27.369 27.369 12.254 27.369 27.369 27.369m303.599-3.062q-8.383 0-12.897-4.422-4.422-4.422-4.422-12.897v-26.714h-11.33V86.187h11.33V65.92h18.885v20.266h16.121v15.568h-16.121v22.753q0 2.856 1.474 4.33 1.474 1.473 4.329 1.474h10.318v15.476zm-91.204-59.602h17.135v4.975q2.947-3.225 7.185-4.975 4.33-1.842 9.58-1.934 5.158-.093 9.673 1.75t7.83 5.159q3.316 3.408 5.066 8.382 1.843 4.882 1.843 11.976v34.268h-18.977v-32.334q0-3.684-.737-5.711-.645-2.118-2.118-3.593-2.671-2.579-7.278-2.579t-7.277 2.579q-1.566 1.475-2.303 3.593-.645 2.027-.645 5.711v32.334h-18.977zm-39.912 61.168q-9.305 0-16.95-4.146-7.554-4.053-11.976-11.33-4.329-7.186-4.329-15.937t4.329-16.029q4.422-7.277 11.976-11.422 7.645-4.238 16.95-4.238 9.303 0 16.857 4.238 7.646 4.144 11.976 11.422 4.329 7.278 4.329 16.029 0 8.75-4.329 15.937-4.33 7.277-11.976 11.33-7.554 4.146-16.857 4.146m0-16.766q3.869 0 6.908-1.935 3.132-1.934 4.883-5.25t1.75-7.462-1.75-7.462-4.883-5.158q-3.04-1.935-6.908-1.935-3.962 0-7.094 1.935-3.04 1.843-4.79 5.158t-1.75 7.462q0 4.146 1.75 7.462t4.882 5.25q3.133 1.935 7.002 1.935m-75.282-44.402h17.042v7.093q3.04-3.777 7.277-5.803 4.33-2.027 9.304-2.027 3.224 0 6.264.553v17.871q-2.21-.83-6.08-.829-6.816 0-10.778 4.145-2.118 2.119-3.224 5.159-1.013 3.04-1.013 7.83v25.609h-18.792zM162.482 55.88h48.27v17.963h-28.833v17.594H210.2v17.319h-28.281v37.031h-19.437z" /></g></g><defs><clipPath id="frontapp-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark"><path fill="#fff" d="M0 0h496.464v203.988H0z" /></clipPath><clipPath id="frontapp-official-lockup-horizontal-dark-b-official-lockup-horizontal-dark"><path fill="#fff" d="M54.956 56.819H455.48v92.03H54.956z" /></clipPath></defs></svg>;

export function FrontappHorizontalDarkLogo({
  title = "Front",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FrontappHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FrontappHorizontalDarkLogo;
