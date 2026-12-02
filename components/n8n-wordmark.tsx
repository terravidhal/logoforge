/**
 * n8n logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/n8n) · Artwork: official-site (other).
 * n8n is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const N8nWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 84 38" {...props}><path fill="#000" d="M0 36.75h6V24.89c0-6.796 2.766-9.046 6.844-9.046 3.515 0 5.156 1.64 5.156 6.515V36.75h6v-16.5c0-6-3.187-9.75-9.516-9.75-4.171 0-6.984 1.734-8.671 4.688V11.25H0zm42 .75c7.875 0 13.125-4.172 13.125-10.453 0-4.406-2.344-7.64-6.469-9.234C52.078 16.313 54 13.5 54 9.797 54 3.937 49.219 0 42 0S30 3.938 30 9.797c0 3.703 1.922 6.515 5.344 8.015-4.125 1.594-6.469 4.829-6.469 9.235 0 6.281 5.25 10.453 13.125 10.453m0-5.25c-4.172 0-6.75-2.203-6.75-5.86 0-3.656 2.578-5.859 6.75-5.859s6.75 2.203 6.75 5.86c0 3.656-2.578 5.859-6.75 5.859m0-16.687c-3.61 0-6-2.063-6-5.157s2.39-5.156 6-5.156 6 2.063 6 5.156c0 3.094-2.39 5.156-6 5.156M60 36.75h6V24.89c0-6.796 2.766-9.046 6.844-9.046 3.515 0 5.156 1.64 5.156 6.515V36.75h6v-16.5c0-6-3.187-9.75-9.516-9.75-4.171 0-6.984 1.734-8.671 4.688V11.25H60z" style={{
    visibility: "visible"
  }} /></svg>;

export function N8nWordmarkLogo({
  title = "n8n",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <N8nWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default N8nWordmarkLogo;
