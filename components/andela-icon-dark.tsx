/**
 * Andela logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/andela) · Artwork: official-site (trademark).
 * Andela is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AndelaIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 49 52" {...props}><path fill="#fff" d="m44.661 9.937-.021-.021-.281-.167-.065-.042-15.153-8.454-.26-.147A9.1 9.1 0 0 0 24.5 0c-1.597 0-3.087.397-4.36 1.106l-.216.126-.065.041L4.619 9.77l-.302.167h-.021C1.726 11.46 0 14.216 0 17.347v17.327c0 3.152 1.727 5.886 4.317 7.41l.194.105 15.52 8.663A9.15 9.15 0 0 0 24.5 52a9.2 9.2 0 0 0 4.468-1.148l15.499-8.663.043-.021c2.677-1.503 4.49-4.3 4.49-7.515V17.326c-.022-3.13-1.748-5.886-4.339-7.39m.67 16.324h-.087c-11.29.042-20.485 8.976-20.485 19.894 0 .146-.13.25-.259.25a.26.26 0 0 1-.259-.25v-.084c-.043-10.917-9.282-19.81-20.571-19.81a.26.26 0 0 1-.26-.25c0-.147.13-.251.26-.251h.086c11.29-.042 20.485-8.976 20.485-19.894 0-.146.13-.25.259-.25.151 0 .259.125.259.25 0 10.96 9.217 19.894 20.571 19.894.151 0 .26.125.26.25.021.147-.109.25-.26.25" /></svg>;

export function AndelaIconDarkLogo({
  title = "Andela",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AndelaIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AndelaIconDarkLogo;
