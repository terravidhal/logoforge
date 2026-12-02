/**
 * Couchbase logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/couchbase) · Artwork: official-site (trademark).
 * Couchbase is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CouchbaseIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 16 16" {...props}><path d="M13.4 9.4c0 .5-.3.9-.8 1-.9.2-2.9.3-4.6.3s-3.7-.1-4.6-.3c-.5-.1-.8-.5-.8-1V6.3c0-.5.4-.9.8-1 .3-.1.9-.1 1.4-.1.2 0 .3.1.3.4v2.2c1 0 1.8-.1 2.8-.1s1.8.1 2.8.1V5.6c0-.2.2-.4.4-.4.5 0 1.1.1 1.4.1.4.1.8.5.8 1zM8 0C3.6 0 0 3.6 0 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8" style={{
    fill: "#ec1218"
  }} /></svg>;

export function CouchbaseIconLogo({
  title = "Couchbase",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CouchbaseIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CouchbaseIconLogo;
