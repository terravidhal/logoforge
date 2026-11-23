/**
 * Slack logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/slack) · Artwork: official-site (trademark).
 * Slack is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SlackIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 54 54" {...props}><g clipPath="url(#slack-official-icon-a-official-icon)"><path fill="#e3066a" d="M11.379 34a5.644 5.644 0 0 1-5.651 5.65C2.61 39.65.058 37.118.058 34a5.656 5.656 0 0 1 5.65-5.652h5.652v5.651zm2.817 0a5.644 5.644 0 0 1 5.652-5.652A5.656 5.656 0 0 1 25.499 34v14.135a5.644 5.644 0 0 1-5.651 5.652 5.644 5.644 0 0 1-5.652-5.652z" /><path fill="#00b3ff" d="M19.866 11.267a5.644 5.644 0 0 1-5.651-5.651 5.656 5.656 0 0 1 5.651-5.651 5.656 5.656 0 0 1 5.651 5.65v5.652zm.002 2.866a5.644 5.644 0 0 1 5.652 5.652 5.656 5.656 0 0 1-5.652 5.651H5.676a5.644 5.644 0 0 1-5.652-5.651 5.656 5.656 0 0 1 5.652-5.652z" /><path fill="#41b658" d="M42.532 19.785a5.644 5.644 0 0 1 5.652-5.651 5.656 5.656 0 0 1 5.651 5.651 5.656 5.656 0 0 1-5.651 5.652h-5.652zm-2.819.008a5.644 5.644 0 0 1-5.652 5.652 5.656 5.656 0 0 1-5.651-5.652V5.62a5.644 5.644 0 0 1 5.65-5.652 5.644 5.644 0 0 1 5.652 5.652z" /><path fill="#fcc003" d="M34.038 42.482a5.644 5.644 0 0 1 5.651 5.651 5.656 5.656 0 0 1-5.651 5.652 5.656 5.656 0 0 1-5.652-5.652v-5.651zm0-2.832A5.644 5.644 0 0 1 28.387 34a5.656 5.656 0 0 1 5.651-5.652h14.193a5.644 5.644 0 0 1 5.651 5.651 5.656 5.656 0 0 1-5.651 5.652z" /></g><defs><clipPath id="slack-official-icon-a-official-icon"><path fill="#fff" d="M0 0h54v54H0z" /></clipPath></defs></svg>;

export function SlackIconLogo({
  title = "Slack",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SlackIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SlackIconLogo;
