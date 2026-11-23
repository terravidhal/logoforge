/**
 * Jira logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/jira) · Artwork: official-site (trademark).
 * Jira is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const JiraIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 48 48" {...props}><g clipPath="url(#jira-official-icon-a-official-icon)"><g clipPath="url(#jira-official-icon-b-official-icon)"><path fill="#1868db" d="M16.55 32.674h-3.328c-5.02 0-8.622-3.075-8.622-7.578h17.898c.928 0 1.528.66 1.528 1.593V44.7c-4.474 0-7.476-3.624-7.476-8.676zm8.84-8.95h-3.328c-5.02 0-8.622-3.02-8.622-7.523h17.899c.927 0 1.582.604 1.582 1.537V35.75c-4.474 0-7.53-3.624-7.53-8.676zm8.895-8.896h-3.328c-5.02 0-8.622-3.075-8.622-7.578h17.899c.927 0 1.527.659 1.527 1.538v18.01c-4.474 0-7.476-3.623-7.476-8.675z" /></g></g><defs><clipPath id="jira-official-icon-a-official-icon"><path fill="#fff" d="M0 0h48v48H0z" /></clipPath><clipPath id="jira-official-icon-b-official-icon"><path fill="#fff" d="M4.6 7.25h37.162V44.7H4.6z" /></clipPath></defs></svg>;

export function JiraIconLogo({
  title = "Jira",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <JiraIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default JiraIconLogo;
