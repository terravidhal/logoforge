/**
 * Prisma logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/prisma) · Artwork: official-github (trademark).
 * Prisma is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PrismaIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 263 264" {...props}><path fill="#fff" d="M0 0h263v264H0z" /><g clipPath="url(#prisma-official-icon-a-official-icon)"><path fill="#04d5e7" fillRule="evenodd" d="M57.336 92.5 0 149.94v.091z" clipRule="evenodd" /><path fill="#febe29" fillRule="evenodd" d="M263.001 113.861v.173L156.453 220.773z" clipRule="evenodd" /><path fill="#04d5e7" d="M57.336 92.5 0 149.94V53.5L53.21.104V0h96.314z" /><path fill="#fe4352" d="M263 91.745 91.054 264H0v-91.771L171.92 0H263z" /><path fill="#febe29" d="M209.686 264h-96.313l43.08-43.227 106.548-106.739V210.5z" /></g><defs><clipPath id="prisma-official-icon-a-official-icon"><path fill="#fff" d="M0 0h263v264H0z" /></clipPath></defs></svg>;

export function PrismaIconLogo({
  title = "Prisma",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PrismaIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PrismaIconLogo;
