import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/site/Icon";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { container, inputCls } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { formatDate, useSite } from "@/lib/site-store";

export const Route = createFileRoute("/news/")({
  validateSearch: (search: Record<string, unknown>): { q?: string; category?: string } => {
    const q = search["q"];
    const c = search["category"];
    return {
      ...(typeof q === "string" && q ? { q } : {}),
      ...(typeof c === "string" && c ? { category: c } : {}),
    };
  },
  head: () => pageHead("News & Notices", "Search and filter academy news and notices."),
  component: NewsPage,
});

function NewsPage() {
  const { notices } = useSite();
  const { q = "", category = "All" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const categories = ["All", ...Array.from(new Set(notices.map((n) => n.category)))];
  const term = q.trim().toLowerCase();
  const items = notices
    .filter((n) => category === "All" || n.category === category)
    .filter((n) => !term || `${n.title} ${n.summary} ${n.body}`.toLowerCase().includes(term))
    .sort((a, b) => b.date.localeCompare(a.date));
  const update = (next: { q?: string; category?: string }) => {
    const merged = { q, category, ...next };
    void navigate({
      to: ".",
      search: {
        ...(merged.q ? { q: merged.q } : {}),
        ...(merged.category && merged.category !== "All" ? { category: merged.category } : {}),
      },
      replace: true,
      resetScroll: false,
    });
  };
  return (
    <SiteLayout>
      <PageHero eyebrow="Notice Board" title="News & Notices" text="Announcements for trainees, applicants and visitors." />
      <section className={`${container} py-16`}>
        <div className="grid gap-4 md:grid-cols-[minmax(0,22rem)_1fr] md:items-center">
          <label className="relative block">
            <span className="sr-only">Search news and notices</span>
            <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="search" value={q} onChange={(e) => update({ q: e.target.value })} placeholder="Search news and notices" className={`${inputCls} pl-10`} />
          </label>
          <div className="flex flex-wrap gap-2 md:justify-end" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === category}
                onClick={() => update({ category: c })}
                className={`rounded-sm border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition cursor-pointer ${c === category ? "border-navy bg-navy text-gold" : "border-border bg-card text-navy hover:border-gold"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-6 text-sm text-muted-foreground" role="status">
          {items.length} {items.length === 1 ? "result" : "results"}
        </p>
        <ul className="mt-4 grid gap-px overflow-hidden rounded-sm border border-border bg-border">
          {items.map((n) => (
            <li key={n.id} className="bg-card">
              <Link to="/news/$id" params={{ id: n.id }} className="group grid gap-3 p-6 transition hover:bg-accent/40 md:grid-cols-[10rem_minmax(0,1fr)_auto] md:items-center">
                <span className="text-sm text-muted-foreground">{formatDate(n.date)}</span>
                <span className="min-w-0">
                  <span className="mb-1 inline-block rounded-sm bg-navy px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold">{n.category}</span>
                  <span className="block font-display text-xl text-navy transition group-hover:text-royal">{n.title}</span>
                  <span className="block text-base text-muted-foreground">{n.summary}</span>
                </span>
                <Icon name="arrowRight" className="hidden h-5 w-5 text-gold-deep transition group-hover:translate-x-1 md:block" />
              </Link>
            </li>
          ))}
          {items.length === 0 && <li className="bg-card p-10 text-center text-muted-foreground">No news or notices match your search.</li>}
        </ul>
      </section>
    </SiteLayout>
  );
}
