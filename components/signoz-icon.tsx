/**
 * SigNoz logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/signoz) · Artwork: official-site (other).
 * SigNoz is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SignozIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 107 107" {...props}><path d="M60.9 12.8c-1.7 1.8-9.5 8.8-28.9 25.8-11.7 10.2-17.7 15.5-20.4 17.9-.6.5-3.1 2.8-5.6 5l-4.5 3.9-.1 14.4-.1 14.3 2.1-1.8c1.1-1 2.5-2.3 3.1-2.8.7-.6 4.6-4.1 8.8-7.9 8.6-7.7 8.6-7.7 21.6-19.6 5.2-4.7 10.3-9.3 11.5-10.3 1.1-1 5-4.5 8.6-7.7l6.5-5.9-.1-13.1c0-7.1-.3-13.2-.5-13.5-.3-.2-1.2.3-2 1.3m32 8.5c-6.4 5.6-14.5 12.8-18 15.9S67.4 43.8 66 45c-5.5 4.7-6.8 5.9-15 13.1l-8.5 7.6.2 12.9c.1 7.1.2 13.5.2 14.3.1 1.1.5 1 1.9-.5 1-1 5.4-5.1 9.8-8.9 4.3-3.9 9.2-8.3 10.9-9.9 2.6-2.4 6.3-5.8 18.9-17.1 1.2-1.1 4.7-4.3 7.7-7 3-2.8 7-6.3 8.9-7.9l3.5-2.9.1-13.8c.1-7.7.1-13.9 0-13.9 0 .1-5.3 4.7-11.7 10.3" /></svg>;

export function SignozIconLogo({
  title = "SigNoz",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SignozIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SignozIconLogo;
