/**
 * Atlassian logo — Lockup horizontal · mono (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/atlassian) · Artwork: official-site (trademark).
 * Atlassian is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AtlassianHorizontalMonoLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 296 48" {...props}><g clipPath="url(#atlassian-official-lockup-horizontal-mono-a-official-lockup-horizontal-mono)"><g clipPath="url(#atlassian-official-lockup-horizontal-mono-b-official-lockup-horizontal-mono)"><path fill="#6c6f77" d="M34.318 36.567 18.44 4.813c-.312-.688-.625-.813-1-.813-.312 0-.688.125-1.063.75-2.25 3.563-3.25 7.689-3.25 12.002 0 6 3.063 11.627 7.563 20.69.5 1 .876 1.188 1.75 1.188h11.002c.813 0 1.25-.312 1.25-.938 0-.312-.062-.5-.374-1.125M11.252 21.565c-1.25-1.875-1.626-2-1.938-2s-.5.125-1.063 1.25L.313 36.692c-.25.5-.313.688-.313.938 0 .5.438 1 1.375 1h11.19c.75 0 1.312-.625 1.625-1.813.375-1.5.5-2.813.5-4.375 0-4.376-1.938-8.627-3.438-10.877" /></g><path fill="#6c6f77" d="M161.171 16.24c0 4.46 2.017 7.963 10.191 9.555 4.778 1.062 5.839 1.805 5.839 3.398 0 1.592-1.061 2.548-4.458 2.548-3.929 0-8.6-1.38-11.679-3.185v7.219c2.442 1.168 5.627 2.548 11.679 2.548 8.493 0 11.784-3.822 11.784-9.343m0 .107c0-5.309-2.76-7.75-10.723-9.45-4.353-.955-5.414-1.91-5.414-3.29 0-1.699 1.592-2.442 4.459-2.442 3.503 0 6.9 1.062 10.191 2.548v-6.9c-2.335-1.169-5.839-2.018-9.979-2.018-7.856 0-11.89 3.397-11.89 8.918m108.713-8.705v30.257h6.476V14.967l2.654 6.052 9.13 16.986h8.069V7.748h-6.37v19.534l-2.442-5.733-7.325-13.8zm-40.98 0h-7.007v30.257h7.007zm-15.075 21.233c0-5.308-2.761-7.75-10.723-9.449-4.353-.955-5.414-1.91-5.414-3.29 0-1.7 1.592-2.442 4.458-2.442 3.504 0 6.901 1.061 10.192 2.547v-6.9c-2.335-1.168-5.839-2.017-9.979-2.017-7.856 0-11.891 3.397-11.891 8.918 0 4.458 2.017 7.962 10.192 9.554 4.778 1.062 5.839 1.805 5.839 3.397 0 1.593-1.061 2.549-4.459 2.549-3.928 0-8.599-1.38-11.678-3.185v7.219c2.442 1.168 5.627 2.548 11.678 2.548 8.387 0 11.785-3.822 11.785-9.449M106.603 7.748v30.257h14.438l2.229-6.582h-9.661V7.748zm-28.558 0v6.476h7.75v23.78h7.113v-23.78h8.387V7.748zm-10.298 0H58.51L48 38.005h8.069l1.486-5.096c1.805.53 3.715.85 5.627.85 1.91 0 3.821-.32 5.626-.85l1.486 5.096h8.069c-.106 0-10.616-30.257-10.616-30.257m-4.672 19.64c-1.38 0-2.654-.212-3.822-.53l3.822-13.165 3.822 13.165a14.5 14.5 0 0 1-3.822.53m82.914-19.64h-9.236l-10.616 30.257h8.068l1.487-5.096c1.804.53 3.715.85 5.626.85s3.822-.32 5.627-.85l1.486 5.096h8.069zm-4.671 19.64a14.5 14.5 0 0 1-3.822-.53l3.822-13.165 3.822 13.165a14.5 14.5 0 0 1-3.822.53m112.96-19.64h-9.236l-10.511 30.257h8.069l1.486-5.096c1.805.53 3.716.85 5.627.85s3.822-.32 5.626-.85l1.487 5.096h8.068zm-4.565 19.64a14.5 14.5 0 0 1-3.822-.53l3.822-13.165 3.822 13.165c-1.168.318-2.548.53-3.822.53" /></g><defs><clipPath id="atlassian-official-lockup-horizontal-mono-a-official-lockup-horizontal-mono"><path fill="#fff" d="M0 0h296v48H0z" /></clipPath><clipPath id="atlassian-official-lockup-horizontal-mono-b-official-lockup-horizontal-mono"><path fill="#fff" d="M0 4h34.693v34.63H0z" /></clipPath></defs></svg>;

export function AtlassianHorizontalMonoLogo({
  title = "Atlassian",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AtlassianHorizontalMonoLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AtlassianHorizontalMonoLogo;
