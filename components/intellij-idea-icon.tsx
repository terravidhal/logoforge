/**
 * IntelliJ IDEA logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/intellij-idea) · Artwork: official-site (trademark).
 * IntelliJ IDEA is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const IntellijIdeaIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" {...props}><defs><linearGradient id="intellij-idea-official-icon-a-official-icon" x1={-0.717} x2={24.145} y1={7.619} y2={61.246} gradientUnits="userSpaceOnUse"><stop offset={0.1} stopColor="#fc801d" /><stop offset={0.59} stopColor="#fe2857" /></linearGradient><linearGradient id="intellij-idea-official-icon-b-official-icon" x1={4.222} x2={62.927} y1={60.019} y2={1.313} gradientUnits="userSpaceOnUse"><stop offset={0.21} stopColor="#fe2857" /><stop offset={0.7} stopColor="#007eff" /></linearGradient></defs><path fill="#ff8100" d="m15.948 5.816-11.876.002A4.07 4.07 0 0 0 0 9.891v11.507c0 1.188.52 2.318 1.422 3.092l38.16 32.71c.74.632 1.68.98 2.652.98h11.875a4.073 4.073 0 0 0 4.073-4.073V42.6c0-1.189-.52-2.319-1.422-3.092L18.599 6.797a4.07 4.07 0 0 0-2.651-.98" /><path fill="url(#intellij-idea-official-icon-a-official-icon)" d="M14.52 5.816H4.072A4.073 4.073 0 0 0 0 9.89v13.093q0 .289.04.576l5.278 36.944a4.07 4.07 0 0 0 4.032 3.496h15.673a4.073 4.073 0 0 0 4.073-4.074l-.005-18.538c0-.438-.07-.872-.209-1.287l-10.5-31.5a4.07 4.07 0 0 0-3.863-2.785" /><path fill="url(#intellij-idea-official-icon-b-official-icon)" d="M59.928 0H25.959a4.07 4.07 0 0 0-3.743 2.468L6.148 39.958a4.1 4.1 0 0 0-.33 1.605v18.364A4.073 4.073 0 0 0 9.891 64h17.966c.805 0 1.591-.238 2.261-.685L62.187 41.91a4.07 4.07 0 0 0 1.811-3.387L64 4.073A4.073 4.073 0 0 0 59.928 0" /><path fill="#000" d="M52 12H12v40h40z" /><path fill="#fff" d="M17 29.386h2.979v-9.772H17V17h8.839v2.614H22.86v9.772h2.979V32H17zm10.339-.086h2.154q.653 0 1.162-.278.51-.279.787-.787a2.4 2.4 0 0 0 .279-1.163V17h2.925v10.275q0 1.35-.622 2.427a4.44 4.44 0 0 1-1.714 1.687Q31.217 32 29.856 32H27.34zM17 44h16v3H17z" /></svg>;

export function IntellijIdeaIconLogo({
  title = "IntelliJ IDEA",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <IntellijIdeaIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default IntellijIdeaIconLogo;
