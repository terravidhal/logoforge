# Security policy

## Supported versions

Logoforge is a set of static files: SVG logos, generated React components and a JSON manifest.
Only the latest `main` (and the latest release) is supported. The website and the MCP server at
[logoforge.terravidhal.me](https://logoforge.terravidhal.me) always run the latest version.

## What counts as a security issue

- An SVG file that contains a script, an event handler, an external reference or anything else that
  could run code or load a remote resource (every file is checked by `npm run check`, but report it if one slips through).
- A generated React component that renders unescaped content.
- A problem in the shadcn registry, the JSON API or the MCP server that lets someone change what other people receive.

A missing, outdated or wrong logo is not a security issue: [open an issue](https://github.com/terravidhal/logoforge/issues/new) instead.
Brand owners who want a logo removed or corrected: see [logoforge.terravidhal.me/legal](https://logoforge.terravidhal.me/legal).

## How to report

Please **do not open a public issue**. Use one of these private channels:

1. [Report a vulnerability](https://github.com/terravidhal/logoforge/security/advisories/new) on GitHub (private security advisory), or
2. write to **contact@terravidhal.me** with "Security" in the subject.

Include the file or URL concerned, what happens, and how to reproduce it.

## What happens next

- You get an answer within **72 hours**.
- Once the problem is confirmed, the fix ships as soon as possible, usually within a few days, with a note in the release.
- With your permission, you are credited in the release notes and on the [Contributors page](https://logoforge.terravidhal.me/contributors).
