/**
 * n8n logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/n8n) · Artwork: official-site (other).
 * n8n is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const N8nHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 240 48" {...props}><path d="M24 48c2.25 0 3-.75 3-3v-6c0-9 3-12 12-12h6c9 0 12 3 12 12v6c0 2.25.75 3 3 3s3-.75 3-3v-6c0-9 3-12 12-12h6c9 0 12 3 12 12v6c0 2.25.75 3 3 3s3-.75 3-3v-6c0-9 3-12 12-12h6c2.25 0 3-.75 3-3s-.75-3-3-3h-6c-9 0-12-3-12-12V3c0-2.25-.75-3-3-3s-3 .75-3 3v6c0 9-3 12-12 12h-6c-9 0-12-3-12-12V3c0-2.25-.75-3-3-3s-3 .75-3 3v6c0 9-3 12-12 12h-6c-9 0-12-3-12-12V3c0-2.25-.75-3-3-3s-3 .75-3 3v6c0 9-3 12-12 12H3c-2.25 0-3 .75-3 3s.75 3 3 3h6c9 0 12 3 12 12v6c0 2.25.75 3 3 3m174-5.25c7.875 0 13.125-4.172 13.125-10.453 0-4.406-2.344-7.64-6.469-9.234 3.422-1.5 5.344-4.313 5.344-8.016 0-5.86-4.781-9.797-12-9.797s-12 3.938-12 9.797c0 3.703 1.922 6.515 5.344 8.015-4.125 1.594-6.469 4.829-6.469 9.235 0 6.281 5.25 10.453 13.125 10.453M156 42h6V30.14c0-6.796 2.766-9.046 6.844-9.046 3.515 0 5.156 1.64 5.156 6.515V42h6V25.5c0-6-3.187-9.75-9.516-9.75-4.172 0-6.984 1.734-8.672 4.688V16.5H156zm42-4.5c-4.172 0-6.75-2.203-6.75-5.86 0-3.656 2.578-5.859 6.75-5.859s6.75 2.203 6.75 5.86c0 3.656-2.578 5.859-6.75 5.859m0-16.687c-3.61 0-6-2.063-6-5.157s2.39-5.156 6-5.156 6 2.063 6 5.156c0 3.094-2.39 5.156-6 5.156M216 42h6V30.14c0-6.796 2.766-9.046 6.844-9.046 3.515 0 5.156 1.64 5.156 6.515V42h6V25.5c0-6-3.187-9.75-9.516-9.75-4.172 0-6.984 1.734-8.672 4.688V16.5H216z" /></svg>;

export function N8nHorizontalLogo({
  title = "n8n",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <N8nHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default N8nHorizontalLogo;
