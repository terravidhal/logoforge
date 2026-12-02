/**
 * StyleX logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/stylex) · Artwork: official-site (MIT).
 * StyleX is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const StylexIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" {...props}><defs><linearGradient id="stylex-official-icon-a-official-icon" x1="41.054%" x2="73.607%" y1="31.719%" y2="59.893%"><stop offset="0%" stopColor="#5bd3f3" /><stop offset="100%" stopColor="#5bd3f3" /></linearGradient><linearGradient id="stylex-official-icon-b-official-icon" x1="42.152%" x2="65.267%" y1="56.078%" y2="39.384%"><stop offset="0%" stopColor="#d573de" stopOpacity={0} /><stop offset="100%" stopColor="#d573de" /></linearGradient></defs><g fill="none"><path fill="url(#stylex-official-icon-a-official-icon)" d="M123.055 93.425c.987 2.338 5.395 11.62 6.3 13.896-5.512 9.24-6.805 11.638-18.33 26.285-46.902 49.1-83.088 57.034-105.262 34.096q-3.25-3.51-5.763-9.128.708 1.29 1.87 2.84l.28.369.145.187.299.38.31.386.325.394.336.4.35.41.361.415.374.423.387.43.198.218.406.441.208.223.424.452.217.23c27.392 25.07 54.715 3.56 91.813-37.998q8.4-9.876 24.752-35.349m14.325-79.322c17.36 15.085 17.36 38.494 4.337 71.927-.997-2.459-5.393-12.286-6.495-14.803 10.251-28.395 10.489-41.894-4.255-55.355-8.481-7.744-14.504-8.063-25.972-6.177l-.75.126-.378.066-.76.137-.765.142-.385.074-9.042 1.81v-.016l.199-.073c18.146-6.684 33.73-7.219 44.266 2.142" /><path fill="url(#stylex-official-icon-b-official-icon)" d="M125.89 63.514c27.56 52.07 29.299 80.244 20.119 99.954-3.307 7.102-11.554 12.01-15.101 13.92-8.904 4.791-27.34 2.405-43.82-2.433l-2.47-1.053c8.28 2.668 26.277 6.154 35.98 3.486 31.865-8.764 28.074-46.719-3.953-106.326S49.575-4.896 21.954 6.342A23 23 0 0 0 15 10.723l.213-.227.427-.449.214-.22.429-.437c3.08-3.097 6.275-5.514 9.566-6.626 24.98-8.442 67.86-.05 100.041 60.751" /></g></svg>;

export function StylexIconLogo({
  title = "StyleX",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <StylexIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default StylexIconLogo;
