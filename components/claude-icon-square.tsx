/**
 * Claude logo — App icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/claude) · Artwork: official-site (trademark).
 * Claude is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ClaudeIconSquareLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128" {...props}><g clipPath="url(#claude-official-icon-square-a-official-icon-square)"><rect width={128} height={128} fill="url(#claude-official-icon-square-b-official-icon-square)" rx={30} /><path fill="#d97757" d="M0 0h128v128H0z" opacity={0.35} /><path fill="#faf9f5" d="m35.016 79.694 18.416-10.327.304-.905-.304-.504h-.91l-3.087-.187-10.524-.282-9.106-.375-8.855-.47-2.226-.47-2.074-2.769.202-1.361 1.872-1.267 2.682.234 5.92.423 8.904.61 6.426.376 9.562.985h1.518l.202-.61-.506-.376-.405-.375-9.208-6.243-9.967-6.572-5.211-3.802-2.783-1.925-1.416-1.783-.608-3.943 2.53-2.817 3.44.235.86.234 3.492 2.676 7.437 5.774 9.714 7.135 1.417 1.173.57-.385.088-.272-.658-1.08-5.262-9.528-5.616-9.717-2.53-4.037-.657-2.394c-.255-1.005-.405-1.836-.405-2.863l2.884-3.943 1.619-.517 3.896.517 1.619 1.408 2.428 5.539 3.896 8.684 6.071 11.829 1.771 3.52.961 3.24.355.985h.607v-.563l.506-6.666.91-8.167.911-10.515.303-2.957 1.468-3.568 2.934-1.925 2.277 1.08 1.872 2.676-.253 1.737-1.113 7.228L72 42.845l-1.416 7.605h.81l.96-.986 3.846-5.07 6.425-8.074 2.834-3.192 3.339-3.52 2.125-1.69h4.047l2.935 4.412-1.316 4.554-4.148 5.257-3.44 4.46-4.934 6.608-3.06 5.314.274.439.737-.063 11.13-2.394 6.022-1.08 7.184-1.22 3.238 1.502.354 1.549-1.265 3.145-7.69 1.878-9.006 1.83-13.41 3.157-.15.12.176.26 6.048.547 2.58.141h6.325l11.788.892 3.086 2.018 1.822 2.488-.304 1.925-4.756 2.394-6.374-1.502L83.89 72.98l-5.11-1.267h-.708v.422l4.25 4.178 7.842 7.041 9.765 9.107.506 2.253-1.265 1.784-1.316-.188-8.6-6.478-3.34-2.91-7.488-6.337h-.506v.657l1.72 2.535 9.158 13.753.455 4.225-.658 1.361-2.377.845-2.58-.469-5.415-7.558-5.514-8.45-4.453-7.603-.537.339-2.65 28.294-1.214 1.456-2.834 1.079-2.378-1.784-1.264-2.91 1.264-5.774 1.518-7.51 1.215-5.962 1.113-7.416.68-2.478-.06-.166-.544.092-5.591 7.668-8.5 11.5-6.73 7.183-1.618.657-2.783-1.455.253-2.582 1.569-2.3 9.309-11.83 5.616-7.369 3.62-4.23-.036-.612-.2-.017L32.74 89.88l-4.402.563-1.922-1.784.253-2.91.91-.939z" /></g><defs><linearGradient id="claude-official-icon-square-b-official-icon-square" x1={52.5} x2={52.5} y1={128} y2={0} gradientUnits="userSpaceOnUse"><stop stopColor="#dc6038" /><stop offset={1} stopColor="#d97757" /></linearGradient><clipPath id="claude-official-icon-square-a-official-icon-square"><rect width={128} height={128} fill="#fff" rx={30} /></clipPath></defs></svg>;

export function ClaudeIconSquareLogo({
  title = "Claude",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ClaudeIconSquareLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ClaudeIconSquareLogo;
