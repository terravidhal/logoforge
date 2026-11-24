/**
 * Kotlin logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/kotlin) · Artwork: official-site (trademark).
 * Kotlin is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KotlinHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 174 48" {...props}><path fill="#000" d="M103.49 16.55c2.15 0 4.11.5 5.86 1.5s3.13 2.38 4.14 4.12 1.51 3.7 1.51 5.85-.5 4.1-1.51 5.85c-1 1.75-2.39 3.12-4.14 4.12-1.76 1-3.74 1.5-5.89 1.5s-4.11-.5-5.86-1.5-3.13-2.37-4.14-4.12c-1.01-1.74-1.51-3.7-1.51-5.85q0-3.225 1.5-5.85c1-1.75 2.38-3.12 4.14-4.12 1.77-1 3.75-1.5 5.9-1.5m61.92 0c1.57 0 2.95.35 4.13 1.03q1.77 1.02 2.76 2.97l.01.03c.65 1.29.98 2.84.98 4.64V39h-5.03V25.99q0-1.59-.54-2.7c-.36-.74-.87-1.31-1.54-1.7s-1.47-.59-2.4-.59c-1 0-1.88.22-2.65.67s-1.37 1.07-1.79 1.88-.63 1.72-.63 2.75v12.69h-5.05V17.07h4.9v3.21c.629-1.06 1.44-1.92 2.45-2.55 1.25-.79 2.72-1.18 4.4-1.18m-40.58-4.84v5.35h5.82l-.02 4.39h-5.82l.02 11.06c0 .6.2 1.1.59 1.49s.89.59 1.49.59h3.72v4.39h-4.73c-1.169 0-2.23-.25-3.16-.75s-1.66-1.2-2.18-2.08q-.78-1.335-.78-3l-.02-11.71h-3.85l.02-4.39h2.4c.55 0 .98-.16 1.31-.5.33-.33.49-.76.49-1.29v-3.55zm13.98-2.69v29.96h-5.05V9.02zm9.96 8.04v21.92h-5.05V17.06zM73.2 9.01V22.6L85.57 9.01h6.39L78.81 23.45l13.44 15.52h-6.59L73.2 24.67v14.3H68V9.01zm30.28 12.03c-1.22 0-2.32.3-3.26.88s-1.68 1.4-2.2 2.46-.78 2.28-.78 3.64.26 2.56.78 3.62a6 6 0 0 0 2.2 2.46c.94.59 2.04.88 3.26.88s2.31-.3 3.27-.88c.95-.58 1.69-1.4 2.21-2.46s.78-2.25.78-3.62-.27-2.58-.79-3.63-1.26-1.87-2.21-2.46-2.04-.89-3.26-.89m45.63-11.3v5.01h-5.76V9.74zm-57.14-.73h-.01l.01-.01z" /><path fill="url(#kotlin-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark)" d="M48 48H0V0h48L23.505 23.648z" /><defs><radialGradient id="kotlin-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark" cx={0} cy={0} r={1} gradientTransform="translate(48)scale(-48)" gradientUnits="userSpaceOnUse"><stop stopColor="#e44857" /><stop offset={0.504} stopColor="#c711e1" /><stop offset={1} stopColor="#7f52ff" /></radialGradient></defs></svg>;

export function KotlinHorizontalDarkLogo({
  title = "Kotlin",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KotlinHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KotlinHorizontalDarkLogo;
