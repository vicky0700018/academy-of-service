import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/site/Icon";
import { NotFoundBlock, PageHero, Paragraphs, SiteLayout } from "@/components/site/SiteLayout";
import { btnGold, container } from "@/components/site/ui";
import { useHydrated } from "@/lib/auth";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/training/$id")({
  head: () => pageHead("Program Details", "Course description, duration, modules and learning outcomes."),
  component: ProgramPage,
});

function ProgramPage() {
  const { id } = Route.useParams();
  const { programs } = useSite();
  const hydrated = useHydrated();
  const p = programs.find((x) => x.id === id);
  if (!p) return <SiteLayout>{hydrated ? <NotFoundBlock label="Program" backTo="/training" backLabel="All training programs" /> : <div className="min-h-[60vh]" />}</SiteLayout>;
  return (
    <SiteLayout>
      <PageHero eyebrow="Training Program" title={p.title} text={p.summary} image={p.image} />
      <section className={`${container} grid gap-14 py-20 lg:grid-cols-[2fr_1fr]`}>
        <article>
          <Link to="/training" className="inline-flex items-center gap-2 text-sm font-semibold text-royal hover:text-gold-deep">
            <Icon name="chevronLeft" className="h-4 w-4" /> All training programs
          </Link>
          <h2 className="mt-8 text-3xl text-navy">About this program</h2>
          <Paragraphs text={p.description} className="mt-4 text-lg text-muted-foreground" />
          <h2 className="mt-12 text-3xl text-navy">Learning outcomes</h2>
          <ul className="mt-5 grid gap-3">
            {p.outcomes.map((o) => (
              <li key={o} className="flex gap-3 border-b border-border pb-3">
                <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-gold-deep" /> {o}
              </li>
            ))}
          </ul>
          <h2 className="mt-12 text-3xl text-navy">Course modules</h2>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2">
            {p.modules.map((m, i) => (
              <li key={m} className="flex items-center gap-4 rounded-sm border border-border bg-card p-4">
                <span className="font-display text-2xl text-gold-deep">{String(i + 1).padStart(2, "0")}</span> {m}
              </li>
            ))}
          </ol>
        </article>
        <aside className="h-fit rounded-sm border border-gold/50 bg-navy p-8 text-offwhite shadow-elegant lg:sticky lg:top-28">
          <p className="eyebrow text-gold">At a glance</p>
          <dl className="mt-6 grid gap-5">
            <div>
              <dt className="text-sm text-offwhite/60">Duration</dt>
              <dd className="font-display text-2xl">{p.duration}</dd>
            </div>
            <div>
              <dt className="text-sm text-offwhite/60">Level</dt>
              <dd className="font-display text-2xl">{p.level}</dd>
            </div>
            <div>
              <dt className="text-sm text-offwhite/60">Modules</dt>
              <dd className="font-display text-2xl">{p.modules.length}</dd>
            </div>
          </dl>
          <Link to="/admissions" className={`${btnGold} mt-8 w-full`}>
            Admission Enquiry
          </Link>
        </aside>
      </section>
    </SiteLayout>
  );
}
