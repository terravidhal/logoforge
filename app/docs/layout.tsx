import { BackButton } from "@/components/back-button";
import { DocsPager } from "@/components/docs/docs-pager";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { PageShell } from "@/components/page-shell";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell>
      <div className="grid gap-8 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[200px_1fr] lg:gap-12 lg:pt-14">
        <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
          <BackButton fallback="/" className="self-start" />
          <p className="mb-3 hidden px-3 font-mono text-xs text-muted-foreground lg:block">Docs</p>
          <DocsSidebar />
        </aside>
        <article className="min-w-0">
          {children}
          <DocsPager />
        </article>
      </div>
    </PageShell>
  );
}
