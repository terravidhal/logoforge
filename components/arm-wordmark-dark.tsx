/**
 * Arm logo — Wordmark · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/arm) · Artwork: official-site (trademark).
 * Arm is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ArmWordmarkDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 4332.3 1318.7" {...props}><path d="M977.9 32.6h290.4v1247.6H977.9v-130.4c-127.4 148.2-284.5 168.9-373.4 168.9C219.3 1318.7 0 998.6 0 654.9 0 248.9 278.5 0 607.5 0c91.9 0 251.9 23.7 370.4 177.8zM296.3 660.8c0 216.3 136.3 397.1 346.7 397.1 183.7 0 352.6-133.3 352.6-394.1 0-272.6-168.9-403-352.6-403-210.4 0-346.7 177.8-346.7 400M1614.1 32.6h290.4v112.6c32.6-38.5 80-80 121.5-103.7C2082.3 8.9 2138.6 0 2203.8 0c71.1 0 148.2 11.9 228.2 59.3L2313.4 323c-65.2-41.5-118.5-44.4-148.2-44.4-62.2 0-124.5 8.9-180.8 68.2-80 85.9-80 204.5-80 287.4v646H1614V32.6zm1005.4 0h290.4v115.6C3007.7 29.6 3123.3 0 3218.1 0c130.4 0 251.9 62.2 323 183.7C3644.8 35.6 3801.9 0 3911.5 0c151.1 0 284.5 71.1 355.6 195.6 23.7 41.5 65.2 133.3 65.2 314.1v770.5h-290.4V592.7c0-139.3-14.8-195.6-26.7-222.2-17.8-47.4-62.2-109.6-165.9-109.6-71.1 0-133.3 38.5-171.9 91.9-50.4 71.1-56.3 177.8-56.3 284.5v643h-290.4V592.7c0-139.3-14.8-195.6-26.7-222.2-17.8-47.4-62.2-109.6-166-109.6-71.1 0-133.3 38.5-171.9 91.9-50.4 71.1-56.3 177.8-56.3 284.5v643h-290.4z" style={{
    fill: "#fff"
  }} /></svg>;

export function ArmWordmarkDarkLogo({
  title = "Arm",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ArmWordmarkDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ArmWordmarkDarkLogo;
