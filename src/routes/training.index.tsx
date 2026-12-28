import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/site/Icon";
import { Img } from "@/components/site/Img";
import { Reveal } from "@/components/site/Reveal";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { container } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/training/")({
  head: () => pageHead("Training Programs", "Educational and professional development programs: duration, learning outcomes and course details."),
  component: TrainingPage,
});

function TrainingPage() {
  const { programs, focusAreas } = useSite();
  return (
    <SiteLayout>
      <PageHero eyebrow="Training Programs" title="Education and Professional Development" text="Courses that combine classroom learning, physical conditioning and community engagement." image="/images/program-law.jpg" />
      <section className={`${container} grid gap-16 py-20`}>
        {programs.length === 0 && <p className="text-center text-muted-foreground">No programs have been published yet.</p>}
        {programs.map((p, i) => (
          <Reveal key={p.id} className="grid items-center gap-10 lg:grid-cols-2">
            <Link to="/training/$id" params={{ id: p.id }} className={`group relative block overflow-hidden rounded-sm shadow-elegant ${i % 2 ? "lg:order-2" : ""}`}>
              <Img src={p.image} alt={p.alt} className="aspect-[3/2] w-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute left-0 top-6 bg-gold px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy">{p.level}</span>
            </Link>
            <div>
              <p className="eyebrow flex items-center gap-2 text-gold-deep">
                <Icon name="clock" className="h-4 w-4" /> {p.duration}
              </p>
              <h2 className="mt-3 text-3xl text-navy sm:text-4xl">{p.title}</h2>
              <p className="mt-4 text-muted-foreground">{p.summary}</p>
              <ul className="mt-5 grid gap-2">
                {p.outcomes.slice(0, 3).map((o) => (
                  <li key={o} className="flex gap-3 text-base">
                    <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-gold-deep" /> {o}
                  </li>
                ))}
              </ul>
              <Link to="/training/$id" params={{ id: p.id }} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-royal transition hover:gap-3 hover:text-gold-deep">
                Program details <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="bg-navy py-16 text-offwhite">
        <div className={`${container} grid gap-8 sm:grid-cols-2 lg:grid-cols-3`}>
          {focusAreas.map((f) => (
            <div key={f.id} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 text-gold">
                <Icon name={f.icon} />
              </span>
              <div>
                <h3 className="text-xl">{f.title}</h3>
                <p className="mt-1 text-base text-offwhite/70">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
