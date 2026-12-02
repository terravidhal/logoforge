/**
 * Traefik Proxy logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/traefik) · Artwork: official-site (trademark).
 * Traefik Proxy is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TraefikIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 128 128" {...props}><style>{"@media (prefers-color-scheme:dark){path{fill:#fff}}"}</style><defs><path id="traefik-official-icon-path-1-official-icon" d="M0 0h128v128H0z" /></defs><g id="traefik-official-icon-TraefikProxy-icon-black-official-icon" fill="none" fillRule="evenodd" stroke="none" strokeWidth={1}><mask id="traefik-official-icon-mask-2-official-icon" fill="#fff"><use xlinkHref="#traefik-official-icon-path-1-official-icon" /></mask><g id="traefik-official-icon-Group-official-icon" fill="#000" fillRule="nonzero" mask="url(#traefik-official-icon-mask-2-official-icon)"><path id="traefik-official-icon-Shape-official-icon" d="M55.5 0c5.034 0 9.509 3.554 9.509 7.93 0 4.377-4.26 7.931-9.509 7.931q-.9 0-2.351-.295a3.17 3.17 0 0 0-2.199.351L16.858 35.322a1.587 1.587 0 0 0 .008 2.762l36.957 20.763c.96.539 2.13.541 3.091.006l37.157-20.669a1.587 1.587 0 0 0 .013-2.766L82.49 28.832a3.17 3.17 0 0 0-3.102-.015L67.15 35.611a1.08 1.08 0 0 0-.55.827l-.005.117c0 4.377-4.261 7.93-9.51 7.93-5.247 0-9.508-3.553-9.508-7.93s4.26-7.93 9.509-7.93q.293 0 .672.031l.4.04.445.055a3.17 3.17 0 0 0 1.964-.369l18.1-10.045a4.75 4.75 0 0 1 4.462-.08l.19.103 25.275 14.358c3.168 1.8 3.205 6.328.133 8.198l-.17.1-16.908 9.404a1.587 1.587 0 0 0 .032 2.79l16.747 8.815c3.324 1.75 3.404 6.485.14 8.346L57.71 99.376a4.75 4.75 0 0 1-4.71-.002L2.429 70.49c-3.266-1.866-3.177-6.61.159-8.351L19.517 53.3a1.587 1.587 0 0 0 .043-2.79L2.427 40.886C-.74 39.106-.81 34.595 2.235 32.7l.17-.101L44.482 8.65a3.17 3.17 0 0 0 1.423-1.705l.054-.169C47.436 2.376 50.797 0 55.5 0m23.48 58.42L58.2 70.378l-.19.104a4.73 4.73 0 0 1-4.495-.084L32.802 58.71a3.15 3.15 0 0 0-3.012-.048L17.85 64.91a1.59 1.59 0 0 0-.052 2.785l36.477 20.887a3.15 3.15 0 0 0 3.134 0L94.2 67.549a1.59 1.59 0 0 0-.046-2.783l-12.13-6.4a3.15 3.15 0 0 0-3.046.056z" transform="translate(9 14)" /></g></g></svg>;

export function TraefikIconLogo({
  title = "Traefik Proxy",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TraefikIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TraefikIconLogo;
