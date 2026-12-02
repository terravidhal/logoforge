/**
 * Vercel AI SDK logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vercel-ai-sdk) · Artwork: official-github (Apache-2.0).
 * Vercel AI SDK is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VercelAiSdkIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" {...props}><rect width={64} height={64} rx={14} /><path fill="#fff" d="m32 16 18 32H14z" /></svg>;

export function VercelAiSdkIconLogo({
  title = "Vercel AI SDK",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VercelAiSdkIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VercelAiSdkIconLogo;
