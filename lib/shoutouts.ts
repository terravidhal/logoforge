/**
 * Posts where people shared Logoforge, shown on the home page (« Shared by builders »).
 * To add one: drop the author's avatar in public/shoutouts/, then append an entry.
 * The text is copied as posted; links inside it are listed in `links` so they render clickable.
 */
export type Shoutout = {
  url: string;
  name: string;
  handle: string;
  verified?: boolean;
  /** Path under public/ */
  avatar: string;
  /** One-line bio, shown under the card. */
  bio?: string;
  /** Paragraphs of the post. */
  text: string[];
  /** Substrings of `text` to render as links (the shortened URLs X displays). */
  links?: Record<string, string>;
  /** ISO date */
  date: string;
  /** Media attached to the post — our own crisp capture of what it showed. */
  media?: { light: string; dark: string; alt: string; video?: boolean };
};

export const shoutouts: Shoutout[] = [
  {
    url: "https://x.com/alibey_10/status/2107481252672532653",
    name: "Ali Bey",
    handle: "alibey_10",
    verified: true,
    avatar: "/shoutouts/alibey_10.jpg",
    bio: "Building shoogle.dev, the shadcn search engine",
    text: [
      "Logoforge a shadcn registry for brand logos, built by @TerraVidhal",
      "logoforge.terravidhal.me",
      "more cool registries on → shoogle.dev/directory",
    ],
    links: {
      "@TerraVidhal": "https://x.com/TerraVidhal",
      "logoforge.terravidhal.me": "https://logoforge.terravidhal.me",
      "shoogle.dev/directory": "https://shoogle.dev/directory",
    },
    date: "2026-10-06T15:41:00Z",
    media: {
      light: "/shoutouts/logoforge-hero-light.webp",
      dark: "/shoutouts/logoforge-hero-dark.webp",
      alt: "Logoforge home page: “Every logo your stack ships with”",
      video: true,
    },
  },
];
