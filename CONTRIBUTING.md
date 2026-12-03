# Contributing to Logoforge

Thank you for helping. Every logo request, report and fix makes the set better for everyone,
and every contributor is listed on the [Contributors page](https://logoforge.terravidhal.me/contributors)
with a badge for their GitHub profile:

[![Logoforge contributor](https://logoforge.terravidhal.me/badges/contributor.svg)](https://logoforge.terravidhal.me/contributors)

## Request a logo

[Open an issue](https://github.com/terravidhal/logoforge/issues/new?template=logo-request.md) with the brand name
and a link to its official brand assets or press kit. Requests are usually handled within a few days.

## Report a problem

A logo is outdated, the colours are wrong, the mono version looks off, a component fails to install:
[open an issue](https://github.com/terravidhal/logoforge/issues/new) with the logo's name and a screenshot if you can.

## Add a logo yourself

Requirements: Node.js 20.11 or later.

```bash
git clone https://github.com/terravidhal/logoforge.git
cd logoforge
npm install
```

**From a free set** (Simple Icons, gilbarbara/logos):

1. Add an entry to `data/curation.json`:
   `{ "slug": "acme", "si": "<simple-icons slug>", "gb": "<gilbarbara shortname>", "categories": ["devtools"] }`.
2. Run `npm run import && npm run analyze && npm run import`, then open the contact sheet in `reports/`
   and look at your logo on light and dark, in colour and mono.
3. Fix anything off in `data/overrides.json` with a `reason`.

**When no free set has it**: create `data/additions/<slug>/icon.svg` from a public-domain file or the brand's
own website, plus a `source.json` (`origin`, `page`, `file`, `license`: `public-domain` or `trademark`, `retrieved`),
and add `"addition": true` to its curation entry. Never trace a PNG: if no vector exists, the logo waits.

Categories are listed in [`data/categories.json`](data/categories.json).

## Before you open a pull request

- `npm run check` passes (it vets every SVG: no script, no external reference, a source and an allowed licence for every file).
- One brand per pull request when possible, with the link to the official source in the description.
- Do not edit the logo counts in the README by hand: `npm run import` updates them.

## Code of Conduct

Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).
