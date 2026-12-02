/**
 * Mintlify logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/mintlify) · Artwork: official-site (trademark).
 * Mintlify is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MintlifyIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" baseProfile="tiny-ps" viewBox="0 0 980 980" {...props}><path fill="#18e299" d="M817.701 404.994V202.123c0-21.77-17.662-39.123-39.106-39.123H575.818c-31.852 0-63.388 6.31-92.716 18.299-29.329 12.305-56.134 29.974-78.525 52.69L403 235.567c-29.644 29.973-50.773 67.202-61.495 108.218 19.237-5.048 39.104-7.572 58.972-7.887 52.98-.632 105.016 16.406 147.274 48.272 38.159 28.396 67.171 67.519 82.939 112.636 16.399 45.749 18.291 95.599 5.992 142.609 40.682-10.727 78.211-31.866 108.17-61.523l1.577-1.578c22.39-22.401 40.365-49.219 52.664-78.561s18.292-60.893 18.292-92.759z" /><path fill="#0c8c5e" d="M335.451 401.567c.314-62.235 25.133-121.955 68.804-166.588L235.543 403.767c-.628.629-1.257.943-1.885 1.572-41.157 40.861-65.976 95.553-70.06 153.387-3.771 54.063 10.367 107.497 40.528 152.13 2.876 4.257 10.682 5.658 15.081 1.571L322.57 609.331c32.359-32.374 42.413-80.465 27.019-123.527-9.74-26.717-14.452-55.32-14.138-84.237m409.998 174.761c-32.36 31.747-72.889 53.749-116.874 63.492-44.298 9.744-90.167 6.916-132.894-8.172h-.629c-43.042-15.401-91.11-5.343-123.47 26.717L268.218 761.462c-4.398 4.4-3.77 11.629 1.571 15.087 44.612 29.86 98.023 44.319 152.061 40.547 57.808-4.086 112.159-28.917 153.316-70.093l1.571-1.572 168.712-168.788z" /></svg>;

export function MintlifyIconLogo({
  title = "Mintlify",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MintlifyIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MintlifyIconLogo;
