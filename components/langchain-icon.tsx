/**
 * LangChain logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/langchain) · Artwork: official-site (MIT).
 * LangChain is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const LangchainIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 40 40" {...props}><rect width={40} height={40} fill="#030710" rx={8} /><path stroke="#7fc8ff" strokeWidth={4.816} d="m21.705 21.704 3.573-3.574a4.818 4.818 0 1 0-6.814-6.813l-3.573 3.573" /><path stroke="#7fc8ff" strokeWidth={4.816} d="m18.297 18.296-3.573 3.574a4.818 4.818 0 1 0 6.814 6.813l3.573-3.573" /></svg>;

export function LangchainIconLogo({
  title = "LangChain",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <LangchainIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default LangchainIconLogo;
