/**
 * Discourse logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/discourse) · Artwork: official-site (trademark).
 * Discourse is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const DiscourseIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 36 37" {...props}><g clipPath="url(#discourse-official-icon-dark-a-official-icon-dark)"><path fill="#fff" d="M17.784 0C8.129 0 0 8.122 0 18.144v18.788l17.78-.017c9.655 0 17.486-8.436 17.486-18.454S27.43 0 17.784 0" style={{
      fill: "#fff",
      fillOpacity: 1
    }} /><path fill="#fff9ae" d="M17.966 7.023c-3.82.002-7.354 2.09-9.309 5.493a11.62 11.62 0 0 0-.22 11.11l-1.96 6.547 7.042-1.651c4.032 1.885 8.763 1.039 11.955-2.14 3.192-3.177 4.2-8.05 2.552-12.309-1.65-4.258-5.626-7.051-10.05-7.051z" style={{
      fill: "#fff9ae",
      fill: "color(display-p3 1 .9765 .6824)",
      fillOpacity: 1
    }} /><path fill="#00aeef" d="M26.441 25.228c-3.078 4.03-8.4 5.379-12.922 3.275l-7.042 1.672 7.169-.879c4.752 2.889 10.837 1.618 14.143-2.954 3.305-4.572 2.778-10.99-1.225-14.917 3.006 4.087 2.954 9.772-.124 13.8z" style={{
      fill: "#00aeef",
      fill: "color(display-p3 0 .6824 .9373)",
      fillOpacity: 1
    }} /><path fill="#00a94f" d="M25.834 23.093c-2.656 4.34-7.81 6.258-12.52 4.657l-6.837 2.426 7.042-1.654c5.016 2.35 10.934.427 13.759-4.476s1.66-11.22-2.708-14.693c3.4 3.74 3.923 9.4 1.265 13.74" style={{
      fill: "#00a94f",
      fill: "color(display-p3 0 .6627 .3098)",
      fillOpacity: 1
    }} /><path fill="#f15d22" d="M9.086 23.876c-1.963-4.91-.345-10.574 3.877-13.584 4.225-3.007 9.899-2.536 13.609 1.13-3.436-4.678-9.762-5.82-14.517-2.62s-6.333 9.66-3.617 14.822L6.477 30.17z" style={{
      fill: "#f15d22",
      fill: "color(display-p3 .9451 .3647 .1333)",
      fillOpacity: 1
    }} /><path fill="#d0232b" d="M8.438 23.627c-2.435-4.668-1.394-10.467 2.499-13.91 3.891-3.445 9.576-3.598 13.632-.363-3.892-4.252-10.28-4.69-14.675-1s-5.32 10.26-2.126 15.099l-1.29 6.724z" style={{
      fill: "#d0232b",
      fill: "color(display-p3 .8157 .1373 .1686)",
      fillOpacity: 1
    }} /></g><defs><clipPath id="discourse-official-icon-dark-a-official-icon-dark"><path fill="#fff" d="M0 0h36v37H0z" style={{
        fill: "#fff",
        fillOpacity: 1
      }} /></clipPath></defs></svg>;

export function DiscourseIconDarkLogo({
  title = "Discourse",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <DiscourseIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default DiscourseIconDarkLogo;
