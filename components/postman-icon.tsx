/**
 * Postman logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/postman) · Artwork: official-site (trademark).
 * Postman is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PostmanIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32" {...props}><path fill="#ff6c37" d="M18.038.13a16 16 0 1 0-4.076 31.74A16 16 0 0 0 18.038.13" /><g fill="#fff"><path d="M11.568 17.011a.06.06 0 0 0 .07.032l2.56-.552L13.12 15.4l-1.534 1.534a.06.06 0 0 0-.02.077M23.555 6.02a2.386 2.386 0 1 0 1.005 4.55l-1.623-1.623a.2.2 0 0 1 0-.283l2.12-2.118a2.4 2.4 0 0 0-1.502-.527" /><path d="M25.348 6.82 23.361 8.8l1.558 1.558q.173-.12.32-.272a2.4 2.4 0 0 0 .11-3.265m-3.977 3.653h-.035a.6.6 0 0 0-.123.01H21.2a1 1 0 0 0-.132.04l-.033.015a1 1 0 0 0-.093.048l-.035.023a1 1 0 0 0-.11.09l-5.892 5.894.73.73 6.24-5.478a1 1 0 0 0 .096-.102l.027-.035a1 1 0 0 0 .11-.234c0-.019.012-.038.016-.057a1 1 0 0 0 .016-.12v-.14c0-.029 0-.038-.008-.057a.78.78 0 0 0-.61-.613h-.03a1 1 0 0 0-.12-.014m-7.976 4.643 1.21 1.203 5.909-5.909a1.18 1.18 0 0 1 .71-.331c-1.045-.8-2.184-.59-7.829 5.037m8.812-3.04-.072.07-6.24 5.475 1.06 1.06c2.63-2.488 4.965-4.858 5.251-6.605M6.643 24.904a.06.06 0 0 0 .051.042l2.72.187-1.525-1.525-1.233 1.232a.06.06 0 0 0-.013.064m1.531-1.579 1.608 1.608a.12.12 0 0 0 .152.02.12.12 0 0 0 .062-.139l-.27-1.155a.346.346 0 0 1 .178-.385c2.819-1.413 5.092-2.868 6.761-4.32l-1.12-1.12-2.4.516zm7.027-5.831-.602-.601-.831.83a.04.04 0 0 0 0 .051.04.04 0 0 0 .046.021z" /></g><path fill="#ff6c37" d="M25.404 8.11a.185.185 0 1 0-.33.16.56.56 0 0 1-.07.602.185.185 0 0 0 .285.237.93.93 0 0 0 .115-.999" /></svg>;

export function PostmanIconLogo({
  title = "Postman",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PostmanIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PostmanIconLogo;
