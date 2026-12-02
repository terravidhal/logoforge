/**
 * GitHub Copilot logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/github-copilot) · Artwork: official-site (trademark).
 * GitHub Copilot is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GithubCopilotIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 96 96" {...props}><g clipPath="url(#github-copilot-official-icon-dark-a-official-icon-dark)"><g fill="#fff" fillRule="evenodd" clipPath="url(#github-copilot-official-icon-dark-b-official-icon-dark)" clipRule="evenodd"><path d="M95.688 67.968C92.245 73.948 72.252 88.062 48 88.062S3.755 73.949.312 67.968c-.251-.438-.333-.937-.333-1.442V55.88c0-.442.068-.88.232-1.29 1.489-3.74 5.388-9.17 10.42-10.627.668-1.713 1.656-4.216 2.578-6.065-.155-1.414-.209-2.872-.209-4.346 0-5.324 1.129-9.993 4.529-13.47 1.588-1.625 3.559-2.871 5.896-3.808 5.597-4.547 13.567-8.372 24.489-8.372 10.921 0 19.064 3.825 24.661 8.372 2.337.937 4.308 2.183 5.896 3.807 3.4 3.477 4.529 8.146 4.529 13.47 0 1.474-.054 2.932-.209 4.346.922 1.849 1.91 4.352 2.578 6.065C90.4 45.42 94.3 50.85 95.789 54.59c.164.41.232.848.232 1.29v10.647c0 .505-.082 1.004-.333 1.442M51.253 32.26a29 29 0 0 1-.254-3.575v-.084c.006-3.078.679-5.08 1.753-6.31 1.365-1.562 4.186-2.76 10.13-2.116 6.024.652 9.39 2.147 11.3 4.099C76.028 26.165 77 28.992 77 33.55c0 4.844-.698 7.706-2.233 9.447C73.307 44.653 70.433 46 64.139 46c-4.84 0-7.606-1.574-9.375-3.75-1.9-2.338-2.969-5.762-3.511-9.99m-6.506 0c.17-1.327.251-2.514.254-3.575v-.084c-.006-3.078-.679-5.08-1.753-6.31-1.365-1.562-4.186-2.76-10.13-2.116-6.024.652-9.39 2.147-11.3 4.099C19.972 26.165 19 28.992 19 33.55c0 4.844.698 7.706 2.233 9.447C22.693 44.653 25.567 46 31.861 46c4.84 0 7.606-1.574 9.375-3.75 1.9-2.338 2.969-5.762 3.511-9.99m3.942 11.737c-.23.002.23 0 0 0s-1.148.002-1.378 0a17 17 0 0 1-1.418 2.035C42.813 49.822 38.218 52 31.86 52c-6.9 0-11.956-1.436-15.129-5.034-.18-.205-.341-.42-.341-.42l-.391.42v26.336c5.74 3.12 18.058 8.716 32 8.716s26.26-5.597 32-8.716V46.966l-.39-.42s-.133.182-.342.42C76.095 50.564 71.038 52 64.138 52c-6.356 0-10.952-2.178-14.03-5.967a17 17 0 0 1-1.42-2.035" /><path d="M58 57a4 4 0 0 1 4 4v8a4 4 0 1 1-8 0v-8a4 4 0 0 1 4-4m-20 0a4 4 0 0 1 4 4v8a4 4 0 1 1-8 0v-8a4 4 0 0 1 4-4" /></g></g><defs><clipPath id="github-copilot-official-icon-dark-a-official-icon-dark"><path fill="#fff" d="M0 0h96v96H0z" /></clipPath><clipPath id="github-copilot-official-icon-dark-b-official-icon-dark"><path fill="#fff" d="M0 0h96v96H0z" /></clipPath></defs></svg>;

export function GithubCopilotIconDarkLogo({
  title = "GitHub Copilot",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GithubCopilotIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GithubCopilotIconDarkLogo;
