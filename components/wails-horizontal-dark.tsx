/**
 * Wails logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/wails) · Artwork: official-site (MIT).
 * Wails is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const WailsHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" fillRule="evenodd" strokeLinejoin="round" strokeMiterlimit={2} viewBox="0 0 1291 314" {...props}><linearGradient id="wails-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark"><stop offset={0} stopColor="#e33232" /><stop offset={1} stopColor="#6b000d" /></linearGradient><linearGradient xlinkHref="#wails-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark" id="wails-official-lockup-horizontal-dark-b-official-lockup-horizontal-dark" x1={0} x2={1} y1={0} y2={0} gradientUnits="userSpaceOnUse" /><linearGradient xlinkHref="#wails-official-lockup-horizontal-dark-a-official-lockup-horizontal-dark" id="wails-official-lockup-horizontal-dark-c-official-lockup-horizontal-dark" x1={1.35} x2={0.548} y1={0.447} y2={-0.15} gradientUnits="userSpaceOnUse" /><g fillRule="nonzero"><path fill="#fff" d="M581.01 111.758h36.254l-3.482 77.156 23.932-77.156h29.292l-.357 77.156 20.807-77.156h36.254l-45.9 130.38h-33.488l.357-81.533-25.45 81.533h-33.397zm229.556 84.837h14.555l.447-48.312-15.003 48.312zm-50.721 45.543 49.025-130.38h42.953l9.196 130.38h-36.792l.181-19.201h-21.523l-5.716 19.201zm169.973 0 20.628-130.382h36.435l-20.72 130.38-36.344.001zm125.862 0 20.719-130.38h36.52l-15.538 98.051h26.701l-5.088 32.329zm143.45-40.278q6.071 5.091 12.771 7.862c6.7 2.771 8.749 2.766 12.857 2.766q5.447 0 8.661-2.99c3.214-2.99 3.216-4.719 3.216-8.173 0-2.972-.894-5.937-2.678-8.884s-5.241-6.859-10.359-11.741c-6.194-6.013-10.447-11.312-12.771-15.897s-3.48-9.643-3.48-15.178q-.001-18.665 11.832-29.648c11.833-10.983 18.588-10.985 32.103-10.985 5.477 0 10.683.611 15.626 1.832s9.97 3.111 15.093 5.671l-5.181 31.792q-5.895-4.108-11.472-6.251-5.584-2.147-10.673-2.146c-3.035 0-5.435.789-7.188 2.364s-2.636 3.739-2.636 6.477q0 5.54 10.093 15.538l1.965 1.962c6.786 6.671 11.251 12.385 13.395 17.151 2.143 4.761 3.214 10.264 3.214 16.518q0 20.898-12.905 32.95c-12.905 12.052-20.375 12.058-35.317 12.058-6.372 0-12.397-.759-18.083-2.276q-8.528-2.283-14.332-6.299l6.251-34.47z" /><path fill="url(#wails-official-lockup-horizontal-dark-b-official-lockup-horizontal-dark)" d="M.883-.081.121.081l.135-.144z" transform="rotate(178.428 72.552 84.793)scale(166.6617 -166.6617)" /><path fill="url(#wails-official-lockup-horizontal-dark-b-official-lockup-horizontal-dark)" d="M.878-.285-.073.71-1.186.542.015.207l-.861-.13L.355-.258l-.86-.13L.649-.71z" transform="rotate(-171.416 221.147 77.907)scale(107.6488 -107.6488)" /><path fill="url(#wails-official-lockup-horizontal-dark-b-official-lockup-horizontal-dark)" d="M.44-.04.265-.056.177.437l-.488-.692.573-.182h.306z" transform="rotate(-125.18 240.728 56.443)scale(198.703 -198.703)" /><path fill="url(#wails-official-lockup-horizontal-dark-c-official-lockup-horizontal-dark)" d="M.622-.115h.139l.045.102.02.195z" transform="rotate(51.456 213.045 42.477)scale(382.153 -382.153)" /><path fill="url(#wails-official-lockup-horizontal-dark-b-official-lockup-horizontal-dark)" d="M.467.005.49.062.271-.062z" transform="rotate(-165.232 297.277 9.236)scale(382.1528 -382.1528)" /></g><path fill="#fff" d="m260.19 104.246 41.827-10.987-33.349 21.56z" /><path fill="url(#wails-official-lockup-horizontal-dark-b-official-lockup-horizontal-dark)" fillRule="nonzero" d="m.2.001.019-.019.395.03-.095.077L.282.068.2.135l.263.059-.089.072-.236-.08L.047.033l-.178-.299z" transform="rotate(6.209 -968.438 3454)scale(-499.0832 499.0832)" /></svg>;

export function WailsHorizontalDarkLogo({
  title = "Wails",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <WailsHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default WailsHorizontalDarkLogo;
