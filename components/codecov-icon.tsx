/**
 * Codecov logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/codecov) · Artwork: official-site (trademark).
 * Codecov is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CodecovIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" {...props}><g fill="none"><circle cx={30} cy={30} r={30} fill="#f07" /><path fill="#fff" d="M30.053 7.05C16.797 7.05 6 17.74 6 30.783v.107l4.062 2.352h.107c2.566-1.71 5.666-2.352 8.766-1.818 2.138.428 4.17 1.39 5.773 2.887l.749.641.427-.855c.428-.855.855-1.604 1.283-2.352.214-.32.428-.535.641-.855l.428-.535-.534-.427c-2.245-1.818-4.918-3.1-7.804-3.635-2.78-.535-5.56-.428-8.125.427 1.924-8.445 9.407-14.432 18.28-14.432 5.025 0 9.729 1.925 13.257 5.452a17.55 17.55 0 0 1 5.024 8.98c-1.603-.534-3.314-.748-5.024-.748h-.321c-.642 0-1.283.107-2.031.107h-.107c-.214 0-.535.107-.749.107-.427.107-.748.107-1.175.214l-.321.107-.962.32h-.107c-.749.214-1.39.535-2.138.856-.321.106-.642.32-.962.534h-.107c-1.604.962-3.1 2.138-4.277 3.635l-.106.214c-.321.427-.535.748-.749.962s-.32.534-.534.855l-.107.214c-.214.32-.32.641-.428.855v.107c-.32.641-.641 1.39-.855 2.138v.107a18.2 18.2 0 0 0-.855 5.452v2.031c0 .214.107.535.107.749.534 2.565 1.71 5.024 3.527 7.269l.107.107.107-.107c.749-.855 2.46-3.528 2.673-5.131a11.06 11.06 0 0 1-1.283-5.132c0-5.986 4.704-11.01 10.797-11.332h.428c2.459-.107 4.918.642 6.949 2.032h.107L54 30.89v-.107c0-6.308-2.459-12.294-7.056-16.784-4.49-4.49-10.476-6.949-16.89-6.949" /></g></svg>;

export function CodecovIconLogo({
  title = "Codecov",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CodecovIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CodecovIconLogo;
