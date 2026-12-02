/**
 * tldraw logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/tldraw) · Artwork: official-github (trademark).
 * tldraw is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TldrawIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32" {...props}><path fill="#000" d="M3.368.5h25.264C30.196.5 31.5 1.83 31.5 3.516v24.967c0 1.687-1.304 3.017-2.868 3.017H3.368C1.804 31.5.5 30.17.5 28.483V3.517C.5 1.83 1.804.5 3.368.5" /><path fill="#fff" d="M18.641 9.152q0 1.16-.793 1.969a2.6 2.6 0 0 1-1.93.808q-1.173 0-1.966-.808-.793-.81-.793-1.969t.793-1.968q.794-.81 1.966-.809 1.137 0 1.93.809.793.808.793 1.968m-5.516 9.732q0-1.16.793-1.968a2.7 2.7 0 0 1 2-.844q1.103 0 1.93.844.828.808.966 1.828.276 1.898-.69 3.761-.93 1.863-2.689 2.847-.966.562-1.586-.035-.586-.562.345-1.336.517-.386.862-.984.345-.597.448-1.23.035-.281-.241-.281-.69-.036-1.414-.774t-.724-1.828" /></svg>;

export function TldrawIconLogo({
  title = "tldraw",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TldrawIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TldrawIconLogo;
