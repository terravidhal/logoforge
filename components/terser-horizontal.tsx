/**
 * Terser logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/terser) · Artwork: official-site (trademark).
 * Terser is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TerserHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 274" {...props}><path fill="#ff6b00" d="M14 0h47v102H14zm0 149v77c0 35 27 48 47 48h23v-48H61v-77z" /><path fill="#05ce7c" d="M0 102h14v47H0zm61 0h23v47H61z" /><path fill="#055600" d="M14 102h47v47H14z" /><path fill="#da1800" d="m234 196 48-20c-6.5-15.4-13-30-19-38l-47 20c10.1 10.5 14.9 23.2 18 38m-60 24c-12.7-8.5-18.5-19.9-17-38l-49 20c3.7 15.3 10 29.2 18 39z" /><path fill="#ff6b00" d="m216 158 47-20c-51-72-167-30-155 64l49-20c4.6-30.7 37-42.6 59-24" /><path fill="#da3ab3" d="M157 182c-1.5 18.1 4.3 29.5 17 38l60-24c-3.1-14.8-7.9-27.5-18-38z" /><path fill="#ff6b00" d="M126 241c35.4 43.7 98 43 138 6l-30-37c-15 17-46 20-60 10" /><path fill="#da3ab3" d="M353 104v-2h-47v60c2.2-29.5 22.3-51.1 47-58" /><path fill="#00b3e3" d="M353 104v58c4.7-13.4 18.4-17.1 28-8l34-34c-18.8-17.8-41.9-21.6-62-16" /><path fill="#00299f" d="M353 104c-24.7 6.9-44.8 28.5-47 58v112h47z" /><path fill="#ff4338" d="M555 102h-75c-67.2 12.1-60.7 107.6 7 109h29c10.2 0 10.2 16 0 16h-68v47h68c36.4-3.6 53.6-26.7 54-53 .4-28.7-20.3-57-55-57h-30c-6.6-2.3-6.6-12.4 0-15h70z" /><path fill="#da1800" d="m719 196 48-20c-6.5-15.4-13-30-19-38l-47 20c10.1 10.5 14.9 23.2 18 38m-60 24c-12.7-8.5-18.5-19.9-17-38l-49 20c3.7 15.3 10 29.2 18 39z" /><path fill="#ff6b00" d="m701 158 47-20c-51-72-167-30-155 64l49-20c4.6-30.7 37-42.6 59-24" /><path fill="#da3ab3" d="M642 182c-1.5 18.1 4.3 29.5 17 38l60-24c-3.1-14.8-7.9-27.5-18-38z" /><path fill="#ff6b00" d="M611 241c35.4 43.7 98 43 138 6l-30-37c-15 17-46 20-60 10" /><path fill="#da3ab3" d="M838 104v-2h-47v60c2.2-29.5 22.3-51.1 47-58" /><path fill="#00b3e3" d="M838 104v58c4.7-13.4 18.4-17.1 28-8l34-34c-18.8-17.8-41.9-21.6-62-16" /><path fill="#00299f" d="M838 104c-24.7 6.9-44.8 28.5-47 58v112h47z" /></svg>;

export function TerserHorizontalLogo({
  title = "Terser",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TerserHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TerserHorizontalLogo;
