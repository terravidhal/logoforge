/**
 * Apollo GraphQL logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/apollo-graphql) · Artwork: official-site (trademark).
 * Apollo GraphQL is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ApolloGraphqlIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128" {...props}><rect width={128} height={128} fill="#02060a" rx={24} /><g fill="#fff"><path d="m85.561 77.736-2.28-6.482-3.004-8.534-2.173-6.176-2.844-8.084-3.304-9.388H55.929l-2.558 7.27-2.28 6.481-11.328 32.19h10.57l3.316-9.396h16.03l-2.845-8.083H56.482l2.172-6.176 4.538-12.898.75-2.134.75 2.134L77.55 85.006l.003.007h10.57z" /><path d="M107.512 39.467a2.04 2.04 0 0 0-3.74.454 2.04 2.04 0 0 0 .189 1.549 45.885 45.885 0 0 1-71.95 55.424A45.886 45.886 0 0 1 85.246 23.31a6.24 6.24 0 0 0 .587 4.25 6.24 6.24 0 0 0 3.192 2.865 6.24 6.24 0 0 0 7.644-2.545 6.24 6.24 0 0 0 .837-4.207 6.24 6.24 0 0 0-6.088-5.277 6.24 6.24 0 0 0-4.046 1.426 49.965 49.965 0 1 0 20.141 19.645" /></g></svg>;

export function ApolloGraphqlIconLogo({
  title = "Apollo GraphQL",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ApolloGraphqlIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ApolloGraphqlIconLogo;
