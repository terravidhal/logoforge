/**
 * Auth0 logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/auth0) · Artwork: official-site (trademark).
 * Auth0 is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const Auth0IconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32" {...props}><rect width={32} height={32} fill="#191919" rx={6} /><path fill="#fff" d="M7.758 14.484c3.765-.621 6.716-3.737 7.334-7.508l.207-1.812c.052-.288-.143-.69-.507-.66-2.844.222-5.528 1.162-7.021 1.773a1.97 1.97 0 0 0-1.224 1.826v5.912c0 .35.314.617.659.562l.552-.09zm9.15-7.508c.62 3.77 3.571 6.887 7.334 7.508l.552.09a.567.567 0 0 0 .66-.56V8.1c0-.802-.483-1.522-1.225-1.826-1.495-.613-4.177-1.551-7.021-1.774-.366-.028-.553.377-.51.66l.208 1.813zm7.331 9.164c-5.145 1.017-7.533 4.442-7.533 10.926 0 .325.322.55.593.37 2.366-1.599 7.572-5.77 8.108-10.99.02-.655-.799-.347-1.168-.306m-16.479 0c5.145 1.017 7.533 4.442 7.533 10.926 0 .325-.322.55-.593.37-2.366-1.599-7.572-5.77-8.108-10.99-.02-.655.799-.347 1.168-.306" /></svg>;

export function Auth0IconLogo({
  title = "Auth0",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <Auth0IconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default Auth0IconLogo;
