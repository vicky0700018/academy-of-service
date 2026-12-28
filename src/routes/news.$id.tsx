import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/site/Icon";
import { NotFoundBlock, PageHero, Paragraphs, SiteLayout } from "@/components/site/SiteLayout";
import { container } from "@/components/site/ui";
import { useHydrated } from "@/lib/auth";
import { pageHead } from "@/lib/seo";
import { formatDate, useSite } from "@/lib/site-store";

export const Route = createFileRoute("/news/$id")({
  head: () => pageHead("Notice", "Full text of an academy news item or notice."),
  component: NoticePage,
});

function NoticePage() {
  const { id } = Route.useParams();
  const { notices } = useSite();
  const hydrated = useHydrated();
  const n = notices.find((x) => x.id === id);
  if (!n) return <SiteLayout>{hydrated ? <NotFoundBlock label="Notice" backTo="/news" backLabel="All news & notices" /> : <div className="min-h-[60vh]" />}</SiteLayout>;
  return (
    <SiteLayout>
      <PageHero eyebrow={`${n.category} · ${formatDate(n.date)}`} title={n.title} />
      <article className={`${container} max-w-3xl py-20`}>
        <Link to="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-royal hover:text-gold-deep">
          <Icon name="chevronLeft" className="h-4 w-4" /> All news & notices
        </Link>
        <p className="mt-8 border-l-2 border-gold pl-5 font-display text-2xl text-navy">{n.summary}</p>
        <Paragraphs text={n.body} className="mt-8 text-lg text-foreground/85" />
      </article>
    </SiteLayout>
  );
}
