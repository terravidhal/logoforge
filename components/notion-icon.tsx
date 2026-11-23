/**
 * Notion logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/notion) · Artwork: official-site (trademark).
 * Notion is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NotionIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 335 350" {...props}><g clipPath="url(#notion-official-icon-a-official-icon)"><path fill="#fff" d="M21.056 15.057 214.701.797c23.78-2.04 29.898-.674 44.844 10.183l61.814 43.446c10.199 7.47 13.599 9.505 13.599 17.649v238.283c0 14.934-5.44 23.766-24.46 25.117L85.619 349.054c-14.277.681-21.073-1.353-28.55-10.864l-45.52-59.06C3.392 268.259 0 260.126 0 250.61V38.808c0-12.213 5.442-22.4 21.056-23.751" /><path fill="#000" fillRule="evenodd" d="M214.701.796 21.056 15.056C5.442 16.41 0 26.597 0 38.808V250.61c0 9.516 3.392 17.649 11.549 28.52l45.52 59.06c7.477 9.511 14.273 11.545 28.55 10.864l224.879-13.579c19.02-1.351 24.46-10.183 24.46-25.117V72.075c0-7.72-3.054-9.95-12.059-16.523l-1.54-1.126-61.814-43.446C244.599.123 238.481-1.243 214.701.796M90.718 68.166c-18.36 1.24-22.532 1.522-32.958-6.948L31.246 40.174c-2.704-2.721-1.348-6.116 5.441-6.79l186.168-13.578c15.623-1.36 23.774 4.08 29.892 8.829l31.931 23.083c1.36.676 4.751 4.744.673 4.744L93.088 68.007l-2.369.16zM69.303 308.318V106.024c0-8.823 2.718-12.9 10.866-13.584l220.808-12.894c7.489-.679 10.88 4.076 10.88 12.894v200.936c0 8.832-1.362 16.31-13.596 16.982L86.964 322.584c-12.228.673-17.66-3.394-17.66-14.266m208.591-191.442c1.355 6.116 0 12.226-6.126 12.913l-10.182 2.028v149.347c-8.839 4.751-16.99 7.467-23.782 7.467-10.875 0-13.598-3.397-21.744-13.575l-66.593-104.543v101.149l21.072 4.755s0 12.214-17.001 12.214l-46.868 2.718c-1.362-2.718 0-9.501 4.754-10.861l12.23-3.389V143.362l-16.982-1.361c-1.361-6.115 2.031-14.933 11.549-15.618l50.28-3.389 69.303 105.904v-93.686l-17.669-2.028c-1.357-7.477 4.071-12.906 10.866-13.579z" clipRule="evenodd" /></g><defs><clipPath id="notion-official-icon-a-official-icon"><path fill="#fff" d="M0 0h335v349.948H0z" /></clipPath></defs></svg>;

export function NotionIconLogo({
  title = "Notion",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NotionIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NotionIconLogo;
