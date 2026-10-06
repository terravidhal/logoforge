import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";

import { Section } from "@/components/section";
import { XIcon } from "@/components/social-icons";
import { Button } from "@/components/ui/button";
import { shoutouts, type Shoutout } from "@/lib/shoutouts";
import { siteConfig, siteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

/** X's verified badge. */
function Verified() {
  return (
    <svg viewBox="0 0 22 22" aria-label="Verified account" className="size-4.5 shrink-0 text-[#1d9bf0]">
      <path
        fill="currentColor"
        d="M20.4 11c0-1.3-.8-2.4-1.9-2.9.4-1.2.1-2.5-.8-3.4-.9-.9-2.2-1.2-3.4-.8C13.8 2.8 12.7 2 11.4 2h-.8C9.3 2 8.2 2.8 7.7 3.9c-1.2-.4-2.5-.1-3.4.8-.9.9-1.2 2.2-.8 3.4C2.4 8.6 1.6 9.7 1.6 11s.8 2.4 1.9 2.9c-.4 1.2-.1 2.5.8 3.4.9.9 2.2 1.2 3.4.8.5 1.1 1.6 1.9 2.9 1.9h.8c1.3 0 2.4-.8 2.9-1.9 1.2.4 2.5.1 3.4-.8.9-.9 1.2-2.2.8-3.4 1.1-.5 1.9-1.6 1.9-2.9z"
      />
      <path fill="#fff" d="M9.6 14.6 6.4 11.4l1.2-1.2 2 2 4.8-4.8 1.2 1.2z" />
    </svg>
  );
}

/** A paragraph of the post, with its links clickable (above the card's own link). */
function Rich({ text, links = {} }: { text: string; links?: Record<string, string> }) {
  const keys = Object.keys(links);
  if (!keys.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`));
  return (
    <>
      {parts.map((part, i) =>
        links[part] ? (
          <a key={i} href={links[part]} target="_blank" rel="noreferrer" className="relative z-10 text-[#1d9bf0] hover:underline">
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </>
  );
}

const when = (iso: string) => {
  const d = new Date(iso);
  const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
  const day = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  return `${time} · ${day}`;
};

/** One post, redrawn natively: crisp at any size, in the site's theme, linking to the original. */
function PostCard({ post, featured }: { post: Shoutout; featured: boolean }) {
  return (
    <article className={cn("group relative flex flex-col rounded-2xl border border-border/60 bg-card p-5 text-left transition-colors hover:border-border sm:p-6", featured && "border-beam")}>
      {/* the whole card opens the post on X; links inside stay clickable on their own */}
      <a href={post.url} target="_blank" rel="noreferrer" className="absolute inset-0 z-0 rounded-2xl" aria-label={`Read ${post.name}'s post on X`} />

      <header className="flex items-start gap-3">
        <Image src={post.avatar} alt="" width={48} height={48} className="size-12 shrink-0 rounded-full ring-1 ring-border/60" />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="flex items-center gap-1 font-semibold">
            <span className="truncate">{post.name}</span>
            {post.verified && <Verified />}
          </p>
          <p className="truncate text-sm text-muted-foreground">@{post.handle}</p>
        </div>
        <XIcon className="size-5 shrink-0 text-foreground/80" />
      </header>

      <div className={cn("mt-4 space-y-3 text-pretty", featured ? "text-[17px] leading-relaxed" : "text-[15px] leading-normal")}>
        {post.text.map((p) => (
          <p key={p}>
            <Rich text={p} links={post.links} />
          </p>
        ))}
      </div>

      {post.media && (
        <div className="relative mt-4 overflow-hidden rounded-xl border border-border/60 bg-muted">
          <Image src={post.media.light} alt={post.media.alt} width={1280} height={800} className="aspect-[16/10] w-full object-cover object-top dark:hidden" sizes="(min-width: 768px) 640px, 100vw" />
          <Image src={post.media.dark} alt={post.media.alt} width={1280} height={800} className="hidden aspect-[16/10] w-full object-cover object-top dark:block" sizes="(min-width: 768px) 640px, 100vw" />
          {post.media.video && (
            <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-md bg-black/70 px-1.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
              <Play className="size-3 fill-current" /> Video
            </span>
          )}
        </div>
      )}

      <footer className="mt-4 flex items-center justify-between gap-3 border-t border-border/60 pt-3 text-sm text-muted-foreground">
        <time dateTime={post.date}>{when(post.date)}</time>
        <span className="inline-flex items-center gap-1 font-medium text-foreground transition-colors group-hover:text-[#1d9bf0]">
          View on X <ArrowUpRight className="size-3.5" />
        </span>
      </footer>
    </article>
  );
}

const shareText = `Logoforge: every brand logo your stack ships with, as clean SVG, React or shadcn components. Free and open source, by @${siteConfig.links.x.split("/").pop()}`;
const shareUrl = `https://x.com/intent/post?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(siteUrl)}`;

/** « Shared by builders »: posts about Logoforge, and an invitation to write the next one. */
export function Shoutouts() {
  if (!shoutouts.length) return null;
  const featured = shoutouts.length === 1;
  return (
    <Section id="shared" className="overflow-hidden px-5 py-20 sm:px-8 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,color-mix(in_oklab,#1d9bf0_14%,transparent),transparent)]" />

      <div className="relative mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background px-3 py-1 font-mono text-xs text-muted-foreground">
          <XIcon className="size-3" /> Seen on X
        </span>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Shared by builders</h2>
        <p className="mt-3 text-base text-pretty text-muted-foreground sm:text-lg">
          Developers are passing Logoforge on to their followers. Every share helps it reach the next person hunting for a logo — thank you.
        </p>
      </div>

      <div className={cn("relative mt-12", featured ? "mx-auto max-w-xl" : "grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3")}>
        {shoutouts.map((post) => (
          <PostCard key={post.url} post={post} featured={featured} />
        ))}
      </div>

      <div className="relative mx-auto mt-10 flex max-w-xl flex-col items-center gap-4 rounded-2xl border border-dashed border-border/80 px-6 py-6 text-center sm:flex-row sm:text-left">
        <p className="flex-1 text-sm text-pretty text-muted-foreground">
          <span className="font-medium text-foreground">Used Logoforge in a project?</span> Share it and tag{" "}
          <a href={siteConfig.links.x} target="_blank" rel="noreferrer" className="font-medium text-foreground underline-offset-4 hover:underline">
            @TerraVidhal
          </a>{" "}
          — your post could be featured here.
        </p>
        <Button render={<a href={shareUrl} target="_blank" rel="noreferrer" />}>
          <XIcon data-icon="inline-start" />
          Share on X
        </Button>
      </div>
    </Section>
  );
}
