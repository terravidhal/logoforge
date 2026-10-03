"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, GripVertical, Link2, Plus, RotateCcw, Search, X } from "lucide-react";

import { CloudPreview, type PreviewDnd } from "@/components/cloud/cloud-preview";
import { DND_MOVE, DND_NEW, insertionIndex, moveItem, sideOf, type DropTarget } from "@/components/cloud/dnd";
import { LogoImage } from "@/components/logo/logo-image";
import { CodeBlock } from "@/components/logo/code-block";
import { useToast } from "@/components/toast";
import {
  CLOUD_DEFAULT,
  CLOUD_MAX,
  CLOUD_MIN,
  cloudCode,
  cloudInstallCommand,
  cloudQuery,
  parseCloud,
  type CloudConfig,
} from "@/lib/cloud";
import type { CatalogItem } from "@/lib/logos";
import { searchCatalog } from "@/lib/search";
import { useUrlState } from "@/lib/use-url-state";
import { cn } from "@/lib/utils";

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-muted-foreground">{label}</p>
      <div role="radiogroup" aria-label={label} className="grid auto-cols-fr grid-flow-col rounded-lg border border-border/60 bg-card p-0.5 text-xs">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "rounded-md px-2.5 py-1.5 transition-colors",
              value === o.value ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CloudBuilder({
  items,
  siteUrl,
  blockforgeUrl,
}: {
  items: CatalogItem[];
  siteUrl: string;
  blockforgeUrl: string;
}) {
  const toast = useToast();
  const bySlug = useMemo(() => new Map(items.map((i) => [i.slug, i])), [items]);
  const { params, set } = useUrlState();
  const config = parseCloud(params, (slug) => bySlug.has(slug));
  const selected = config.logos.map((slug) => bySlug.get(slug)!);

  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [tab, setTab] = useState<"install" | "code">("install");

  // Every change rewrites the URL: the address bar IS the shareable config.
  function update(patch: Partial<CloudConfig>) {
    const next = { ...config, ...patch };
    const query = new URLSearchParams(cloudQuery(next));
    for (const key of ["logos", "layout", "style", "names", "heading"]) set(key, query.get(key));
  }

  const results = useMemo(() => searchCatalog(items, query).slice(0, 40), [items, query]);
  const full = config.logos.length >= CLOUD_MAX;

  function toggle(slug: string) {
    if (config.logos.includes(slug)) {
      if (config.logos.length <= CLOUD_MIN) return toast(`Keep at least ${CLOUD_MIN} logos`, { tone: "info" });
      update({ logos: config.logos.filter((s) => s !== slug) });
    } else {
      if (full) return toast(`${CLOUD_MAX} logos max — remove one first`, { tone: "info" });
      update({ logos: [...config.logos, slug] });
    }
  }

  function move(index: number, delta: number) {
    const logos = [...config.logos];
    const target = index + delta;
    if (target < 0 || target >= logos.length) return;
    [logos[index], logos[target]] = [logos[target], logos[index]];
    update({ logos });
  }

  // ── Drag and drop (list, preview, and from the picker) ──────────────────
  const [dragging, setDragging] = useState<number | null>(null);
  const [dropTarget, setDropTarget] = useState<DropTarget>(null);

  function endDrag() {
    setDragging(null);
    setDropTarget(null);
  }

  function drop(event: React.DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    const at = insertionIndex(dropTarget, config.logos.length);
    const moved = event.dataTransfer.getData(DND_MOVE);
    const added = event.dataTransfer.getData(DND_NEW);
    if (moved !== "") {
      update({ logos: moveItem(config.logos, Number(moved), at) });
    } else if (added) {
      const from = config.logos.indexOf(added);
      if (from !== -1) update({ logos: moveItem(config.logos, from, at) });
      else if (full) toast(`${CLOUD_MAX} logos max — remove one first`, { tone: "info" });
      else update({ logos: [...config.logos.slice(0, at), added, ...config.logos.slice(at)] });
    }
    endDrag();
  }

  /** Props making an element a draggable, droppable slot in `zone`. */
  function slot(zone: "list" | "preview", index: number, axis: "x" | "y") {
    return {
      draggable: true,
      onDragStart: (event: React.DragEvent) => {
        event.dataTransfer.setData(DND_MOVE, String(index));
        event.dataTransfer.effectAllowed = "move";
        setDragging(index);
      },
      onDragOver: (event: React.DragEvent) => {
        event.preventDefault();
        event.stopPropagation();
        const position = sideOf(event, axis);
        setDropTarget((t) =>
          t?.zone === zone && t.index === index && t.position === position ? t : { zone, index, position },
        );
      },
      onDrop: drop,
      onDragEnd: endDrag,
    };
  }

  const previewDnd: PreviewDnd | undefined =
    config.layout === "marquee"
      ? undefined
      : { dragging, target: dropTarget, cellProps: (i) => slot("preview", i, "x") };

  const code = cloudCode(config, selected);
  const install = cloudInstallCommand(siteUrl, config);

  async function share() {
    await navigator.clipboard.writeText(window.location.href);
    toast("Link to this logo cloud copied", { tone: "success" });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      {/* ── Controls ── */}
      <aside className="flex flex-col gap-5 lg:sticky lg:top-20 lg:self-start">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <p className="text-xs font-medium text-muted-foreground">
              Logos <span className="tabular-nums">{config.logos.length}/{CLOUD_MAX}</span>
            </p>
            <button
              type="button"
              onClick={() => update({ logos: CLOUD_DEFAULT.logos })}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="size-3" /> Reset
            </button>
          </div>
          <ol className="flex flex-col gap-1" onDragOver={(event) => event.preventDefault()} onDrop={drop}>
            {selected.map((logo, i) => (
              <li
                key={logo.slug}
                {...slot("list", i, "y")}
                className={cn(
                  "relative flex cursor-grab items-center gap-2 rounded-lg border border-border/60 bg-card py-1 pr-1 pl-1 active:cursor-grabbing",
                  dragging === i && "opacity-40",
                )}
              >
                {dropTarget?.zone === "list" && dropTarget.index === i && (
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute inset-x-1 h-0.5 rounded-full bg-foreground",
                      dropTarget.position === "before" ? "-top-[3px]" : "-bottom-[3px]",
                    )}
                  />
                )}
                <GripVertical aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
                <span className="flex size-5 items-center justify-center">
                  <LogoImage slug={logo.slug} name={logo.name} variants={logo.variants} className="pointer-events-none max-h-5 max-w-5 object-contain" loaderClassName="size-4" />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm">{logo.name}</span>
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${logo.name} up`} className="rounded p-1 text-muted-foreground hover:text-foreground disabled:opacity-30">
                  <ArrowUp className="size-3.5" />
                </button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === selected.length - 1} aria-label={`Move ${logo.name} down`} className="rounded p-1 text-muted-foreground hover:text-foreground disabled:opacity-30">
                  <ArrowDown className="size-3.5" />
                </button>
                <button type="button" onClick={() => toggle(logo.slug)} aria-label={`Remove ${logo.name}`} className="rounded p-1 text-muted-foreground hover:text-foreground">
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <label className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 focus-within:border-foreground/40">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={full ? "12 logos selected" : "Add a logo…"}
              aria-label="Search logos to add"
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>
          <ul className="mt-2 grid max-h-48 grid-cols-4 gap-1 overflow-y-auto rounded-lg border border-border/60 p-1">
            {results.map((logo) => {
              const on = config.logos.includes(logo.slug);
              return (
                <li key={logo.slug}>
                  <button
                    type="button"
                    onClick={() => toggle(logo.slug)}
                    draggable
                    onDragStart={(event) => {
                      event.dataTransfer.setData(DND_NEW, logo.slug);
                      event.dataTransfer.effectAllowed = "copyMove";
                    }}
                    onDragEnd={endDrag}
                    title={`${logo.name}: click to ${on ? "remove" : "add"}, or drag into place`}
                    aria-pressed={on}
                    className={cn(
                      "relative flex aspect-square w-full items-center justify-center rounded-md border transition-colors",
                      on ? "border-foreground bg-accent" : "border-transparent hover:bg-accent",
                    )}
                  >
                    <LogoImage slug={logo.slug} name={logo.name} variants={logo.variants} className="pointer-events-none max-h-6 max-w-6 object-contain" loaderClassName="size-4" />
                    {!on && !full && <Plus className="absolute right-0.5 bottom-0.5 size-2.5 text-muted-foreground" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <Segmented
          label="Layout"
          value={config.layout}
          onChange={(layout) => update({ layout })}
          options={[
            { value: "grid", label: "Grid" },
            { value: "marquee", label: "Marquee" },
            { value: "bento", label: "Bento" },
          ]}
        />
        <Segmented
          label="Logos"
          value={config.style}
          onChange={(style) => update({ style })}
          options={[
            { value: "gray", label: "Grayscale" },
            { value: "color", label: "Brand color" },
          ]}
        />
        <label className="flex items-center justify-between gap-3 text-sm">
          <span className="text-xs font-medium text-muted-foreground">Show names</span>
          <input type="checkbox" checked={config.names} onChange={(e) => update({ names: e.target.checked })} className="size-4 accent-foreground" />
        </label>
        <div>
          <p className="mb-1.5 text-xs font-medium text-muted-foreground">Heading</p>
          <input
            value={config.heading}
            onChange={(e) => update({ heading: e.target.value.slice(0, 80) })}
            placeholder="No heading"
            aria-label="Heading"
            className="h-9 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none focus:border-foreground/40"
          />
        </div>
      </aside>

      {/* ── Preview + output ── */}
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <Segmented
            label="Preview"
            value={theme}
            onChange={setTheme}
            options={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ]}
          />
          <button
            type="button"
            onClick={share}
            className="inline-flex h-8 items-center gap-1.5 self-end rounded-lg border border-border/60 px-3 text-xs hover:bg-accent"
          >
            <Link2 className="size-3.5" /> Share
          </button>
        </div>

        <div
          onDragOver={(event) => event.preventDefault()}
          onDrop={drop}
          onDragLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) setDropTarget(null);
          }}
        >
          <CloudPreview config={config} logos={selected} theme={theme} dnd={previewDnd} />
        </div>
        <p className="-mt-2 text-xs text-muted-foreground">
          {config.layout === "marquee"
            ? "Drag logos in the list to reorder the marquee."
            : "Drag logos in the preview or the list to reorder, or drag one in from the picker."}
        </p>

        <div className="flex gap-1 border-b border-border/60">
          {(["install", "code"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "-mb-px border-b-2 px-3 py-2 text-sm transition-colors",
                tab === t ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {t === "install" ? "shadcn CLI" : "Code"}
            </button>
          ))}
        </div>

        {tab === "install" ? (
          <div className="flex flex-col gap-3">
            <CodeBlock label="Terminal" code={install} wrap />
            <p className="text-sm text-muted-foreground">
              Installs <code className="font-mono text-foreground">components/logo-cloud.tsx</code> and the{" "}
              {selected.length} logo components it imports. Then render{" "}
              <code className="font-mono text-foreground">{"<LogoCloud />"}</code> anywhere — it follows your theme,
              light and dark.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <CodeBlock label="components/logo-cloud.tsx" code={code} />
            <p className="text-sm text-muted-foreground">
              Copying by hand? Install the logos it imports first:{" "}
              <code className="font-mono text-xs break-all text-foreground">
                npx shadcn@latest add {config.logos.map((s) => `@logoforge/${s}`).join(" ")}
              </code>
            </p>
          </div>
        )}

        <a
          href={`${blockforgeUrl}/?ref=logoforge-cloud`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 self-start text-sm font-medium underline-offset-4 hover:underline"
        >
          Need a full landing section around it? Logo blocks on Blockforge
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
