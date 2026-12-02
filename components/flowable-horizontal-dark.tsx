/**
 * Flowable logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/flowable) · Artwork: official-site (trademark).
 * Flowable is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FlowableHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 151 24" {...props}><mask id="flowable-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark" width={151} height={24} x={0} y={0} maskUnits="userSpaceOnUse" style={{
    maskType: "alpha"
  }}><path fill="#d9d9d9" d="M0 0h150.436v24H0z" /></mask><g mask="url(#flowable-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark)"><path fill="#fff" d="M147.061 15.674c-.484.503-.911.804-3.058.804h-7.918a4.08 4.08 0 0 0 3.959 2.69 4.18 4.18 0 0 0 3.316-1.63c.02-.027 1.908 0 3.95 0a5.4 5.4 0 0 1-1.42 2.929 8.4 8.4 0 0 1-5.888 2.566 8.06 8.06 0 0 1-8.049-8.069 8.06 8.06 0 0 1 8.049-8.068 7.784 7.784 0 0 1 7.717 5.833 3.4 3.4 0 0 1-.658 2.945m-7.017-4.869a4.2 4.2 0 0 0-3.959 2.816h7.918a4.2 4.2 0 0 0-3.959-2.816m-13.333 12.229h3.862V.01L126.711 0zm-17.653-7.804h-.003V0h3.791v8.126a7.9 7.9 0 0 1 4.208-1.203 8.03 8.03 0 0 1 8 8.055 8.03 8.03 0 0 1-8 8.056 8.026 8.026 0 0 1-7.996-7.804m7.975 3.86a4.12 4.12 0 0 0 4.104-4.131 4.12 4.12 0 0 0-4.104-4.133 4.12 4.12 0 0 0-4.104 4.133 4.12 4.12 0 0 0 4.104 4.132M103.025 6.897h3.824v16.087h-3.824V21.83a8.07 8.07 0 1 1 0-13.727zm-4.224 12.188a4.14 4.14 0 1 0-4.142-4.142v.003a4.14 4.14 0 0 0 4.14 4.139zM85.57 6.897h3.893l.008 2.537v6.8a6.81 6.81 0 0 1-6.817 6.801h-.022A6.72 6.72 0 0 1 77.748 21a6.77 6.77 0 0 1-4.883 2.035 6.81 6.81 0 0 1-6.842-6.776V6.897h3.909v9.337a2.923 2.923 0 0 0 2.931 2.915h.002a2.924 2.924 0 0 0 2.93-2.915v-6.8l.025-2.537h3.893v4.172l-.01 5.165a2.924 2.924 0 0 0 2.928 2.915 2.924 2.924 0 0 0 2.932-2.915v-6.8zM56.575 23.035a8.07 8.07 0 1 1 0-16.138 8.07 8.07 0 1 1 0 16.138m0-3.922a4.147 4.147 0 1 0 0-8.294 4.148 4.148 0 1 0 0 8.294M43.453.043h3.798v22.954h-3.798zm-9.58 8.817h7.593v3.838h-7.593a3 3 0 0 1-.314-.026v10.362h-3.806v-.076c-.016.01 0-.064 0-.127V8.223c-.122-6.01 2.793-8.054 6.707-8.2a2 2 0 0 1 .3-.023h5.124v3.839h-5.07c-1.832.015-3.255 1.147-3.255 4.276v.768q.156-.024.314-.024" /><path fill="#e84c3d" d="m3.333 24 4.843-4.845h.764a2.306 2.306 0 0 0 2.306-2.306v-.764l6.23-6.231v7.572a1.73 1.73 0 0 0 3.459-.002V5.904a1.73 1.73 0 0 0-1.566-1.973 2 2 0 0 0-.165-.008H7.44a1.73 1.73 0 0 0 0 3.462h7.609l-6.23 6.23h-.802a2.306 2.306 0 0 0-2.306 2.307v.802L.86 21.578c.93-2.821.93-3.082.93-4.154V5.654A5.653 5.653 0 0 1 7.44.002h11.764a5.65 5.65 0 0 1 5.652 5.652v11.77a5.65 5.65 0 0 1-5.652 5.652H7.44c-1.009.002-1.259.002-4.107.924" /></g></svg>;

export function FlowableHorizontalDarkLogo({
  title = "Flowable",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FlowableHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FlowableHorizontalDarkLogo;
