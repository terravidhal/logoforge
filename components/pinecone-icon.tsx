/**
 * Pinecone logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/pinecone) · Artwork: official-site (trademark).
 * Pinecone is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PineconeIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 2" viewBox="0 0 59.13 64.09" {...props}><g data-name="Layer 2"><path d="m18.62 43.16 2 3.46 5.52-3.18-1.31 7.44 3.94.69 1.31-7.44 4.1 4.88 3.05-2.57-7.12-8.49a1.49 1.49 0 0 0-1.9-.33l-9.58 5.54Zm3.3-18.71 2 3.46 5.52-3.18-1.31 7.44 3.94.69 1.31-7.44 4.1 4.88 3.05-2.57-7.12-8.49a1.49 1.49 0 0 0-1.9-.33l-9.58 5.54Zm31.47 5.64-3.46 2 3.18 5.52-7.44-1.31-.69 3.94 7.44 1.31-4.88 4.1 2.57 3.05 8.49-7.12c.56-.47.7-1.27.33-1.9l-5.54-9.58ZM25.22 5.74l2 3.46 5.52-3.18-1.31 7.44 3.94.69 1.31-7.44 4.1 4.88 3.05-2.57L36.7.54a1.49 1.49 0 0 0-1.9-.33l-9.58 5.54Z" style={{
      fillRule: "evenodd",
      fill: "#1c1c1c"
    }} /><circle cx={25.14} cy={60.59} r={3.5} style={{
      fill: "#1c1c1c"
    }} /><path d="m9.02 22.26 2.57 3.06-4.88 4.1 7.44 1.31-.69 3.94-7.44-1.31 3.18 5.52-3.46 1.99-5.54-9.6c-.36-.63-.22-1.43.34-1.9zM24.87 8.73l-.35 3.98-6.34-.55 4.34 6.19-3.28 2.29-4.34-6.19-1.65 6.15-3.85-1.04 2.87-10.7c.19-.7.85-1.17 1.58-1.11l11.03.97Zm18.26 3.22-1.03 3.86 6.15 1.65-6.19 4.34 2.29 3.28 6.19-4.34-.55 6.34 3.98.34.97-11.03c.06-.73-.4-1.39-1.11-1.58l-10.69-2.86ZM16 59l1.03-3.86-6.15-1.65 6.19-4.34-2.29-3.28-6.19 4.34.55-6.34-3.98-.34-.97 11.03c-.06.73.4 1.39 1.11 1.58L15.99 59Zm18.27 3.22.35-3.98 6.34.55-4.34-6.19 3.28-2.29 4.34 6.19 1.65-6.15 3.85 1.04-2.87 10.7c-.19.7-.85 1.17-1.58 1.11l-11.03-.97Z" style={{
      fillRule: "evenodd",
      fill: "#1c1c1c"
    }} /></g></svg>;

export function PineconeIconLogo({
  title = "Pinecone",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PineconeIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PineconeIconLogo;
