/**
 * Svelte logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/svelte) · Artwork: official-github (other).
 * Svelte is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SvelteWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 406 139" {...props}><path d="M59.456 100.338a24.1 24.1 0 0 1-13.72-3.877 19.87 19.87 0 0 1-8.01-10.61l8.35-3.067a15.4 15.4 0 0 0 5.455 6.604 14.37 14.37 0 0 0 8.266 2.429 12.14 12.14 0 0 0 7.882-2.386 8.28 8.28 0 0 0 2.94-6.817 7.46 7.46 0 0 0-.81-3.452 10.3 10.3 0 0 0-1.832-2.6 12.4 12.4 0 0 0-3.153-2.087q-2.132-1.064-3.536-1.62-1.407-.552-4.133-1.49-3.41-1.193-5.114-1.875a38.5 38.5 0 0 1-4.473-2.259 16.5 16.5 0 0 1-4.176-3.152 15.3 15.3 0 0 1-2.514-4.134 14.77 14.77 0 0 1 4.005-16.787q5.114-4.516 13.89-4.516 7.328 0 12.058 3.238a15.66 15.66 0 0 1 6.35 8.607L69 53.214a9.52 9.52 0 0 0-3.963-4.389 13.3 13.3 0 0 0-6.944-1.662 10.7 10.7 0 0 0-6.69 1.875 6.29 6.29 0 0 0-2.428 5.284 5.5 5.5 0 0 0 1.874 4.09 12.9 12.9 0 0 0 3.92 2.642q2.046.852 6.221 2.3 2.555.94 3.791 1.407t3.622 1.576a25 25 0 0 1 3.664 2.003 32 32 0 0 1 2.983 2.429 12.7 12.7 0 0 1 2.6 3.11 17.4 17.4 0 0 1 1.533 3.834 17.6 17.6 0 0 1 .64 4.815q0 8.353-5.71 13.08-5.71 4.73-14.657 4.73m54.622-1.022L93.626 39.664h9.545L116.72 81.25a65 65 0 0 1 1.875 6.817 64 64 0 0 1 1.875-6.817l13.379-41.586h9.459L122.94 99.316Zm47.294 0V39.664h36.984v8.352h-28.12v16.361h18.15v8.352h-18.15v18.235h29.994v8.352Zm61.44 0V39.664h8.863v51.13h29.144v8.522Zm71.41-51.13v51.13h-8.863v-51.13h-16.872v-8.522h42.608v8.522Zm35.193 51.13V39.664H366.4v8.352h-28.12v16.361h18.15v8.352h-18.15v18.235h29.994v8.352Z" style={{
    fill: "#4a4a55"
  }} /></svg>;

export function SvelteWordmarkLogo({
  title = "Svelte",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SvelteWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SvelteWordmarkLogo;
