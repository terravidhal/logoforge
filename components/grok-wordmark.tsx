/**
 * Grok logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/grok) · Artwork: official-site (trademark).
 * Grok is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GrokWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1024 400" {...props}><path fill="#0a0a0a" d="M773.333 355.311V46.371h49.244V250.26l104.15-118.649h59.701l-93.692 101.683L987.3 355.311h-58.831l-76.593-104.844-29.299-.207v105.051zm-149.28 5.171c-73.21 0-112.867-51.49-112.867-117.26 0-66.201 39.657-117.259 112.867-117.259 73.647 0 112.866 51.058 112.866 117.259 0 65.77-39.219 117.26-112.866 117.26m-61.446-117.26c0 51.058 27.891 76.588 61.446 76.588 33.989 0 61.444-25.53 61.444-76.588 0-51.056-27.455-77.018-61.444-77.018-33.555 0-61.446 25.962-61.446 77.018M374.148 355.293V167.072l41.398-35.479h88.028v41.538h-80.183v182.162zm-188.329 5.717C91.959 361.01 36 293.422 36 201.26 36 108.23 93.958 39 187.651 39c73.21 0 126.811 37.211 139.448 106.443h-56.214c-8.281-39.375-41.4-61.442-83.234-61.442-67.546 0-97.178 57.979-97.178 117.259 0 59.278 29.632 116.825 97.178 116.825 64.495 0 92.82-46.298 94.998-84.806h-97.177v-44.804h146.857l-.239 23.425c0 87.042-35.77 149.11-146.271 149.11" /></svg>;

export function GrokWordmarkLogo({
  title = "Grok",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GrokWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GrokWordmarkLogo;
