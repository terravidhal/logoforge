/**
 * Flask logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/flask) · Artwork: official-github (other).
 * Flask is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FlaskIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" style={{
  fillRule: "evenodd",
  clipRule: "evenodd",
  strokeLinejoin: "round",
  strokeMiterlimit: 2
}} viewBox="0 0 500 500" {...props}><path d="M0 0h500v500H0z" style={{
    fill: "none"
  }} /><clipPath id="flask-official-icon-a-official-icon"><path d="M0 0h500v500H0z" /></clipPath><g clipPath="url(#flask-official-icon-a-official-icon)"><path d="M224.446 59.975c-.056-4.151-.483-5.543-2.7-6.823-2.104-1.393-5.288-1.421-8.329-.085L8.743 140.707c-3.042 1.336-5.913 4.008-7.448 6.908-1.535 2.899-1.705 5.97-.511 8.158l17.084 31.384.228.369c1.847 2.928 6.026 3.696 10.29 1.82l1.251-.54c5.344 22.4 14.1 50.429 25.783 70.413l178.294-79.794c-2.559-23.14-9.552-89.602-9.268-119.479zm14.157 145.801L66.905 282.614c10.091 19.132 22.542 39.428 37.722 58.986 50.429-25.698 100.887-51.396 151.316-77.094-3.269-8.471-6.452-17.653-17.34-58.73m258.998 183.07-12.139-18.535c-1.819-2.018-4.633-2.786-7.106-1.791l-15.578 5.999c-1.848-2.047-4.52-2.815-7.135-1.791-5.089 1.99-10.206 4.008-15.294 5.998-1.649.625-2.104 1.847-1.791 3.439l.995 4.861c-28.711 3.099-77.236 1.564-120.701-32.577-19.216-15.066-37.239-36.386-52.277-66.206l-144.75 73.768c26.466 29.08 59.697 54.864 100.973 70.385 57.422 21.633 130.593 23.679 222.838-13.475l.512 2.616c.455 2.928 3.98 6.026 8.755 4.15l15.323-5.97c5.258-1.99 5.287-6.026 4.519-8.641l19.729-7.704c2.217-.853 9.096-6.169 3.183-14.526z" style={{
      fill: "#3babc3",
      fillRule: "nonzero"
    }} /></g></svg>;

export function FlaskIconLogo({
  title = "Flask",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FlaskIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FlaskIconLogo;
