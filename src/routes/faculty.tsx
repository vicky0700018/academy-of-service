import { createFileRoute } from "@tanstack/react-router";
import { Monogram } from "@/components/site/HomeSections";
import { Reveal } from "@/components/site/Reveal";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { container } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/faculty")({
  head: () => pageHead("Faculty", "Instructor profiles, qualifications and departments (sample data)."),
  component: FacultyPage,
});

function FacultyPage() {
  const { faculty } = useSite();
  return (
    <SiteLayout>
      <PageHero eyebrow="Faculty" title="Faculty & Instructors" text="Experienced educators and trainers. Profiles shown are clearly labelled sample data." image="/images/hero-classroom.jpg" />
      <section className={`${container} grid gap-6 py-20 md:grid-cols-2`}>
        {faculty.length === 0 && <p className="text-muted-foreground">No faculty profiles have been published yet.</p>}
        {faculty.map((f, i) => (
          <Reveal key={f.id} delay={(i % 2) * 80} className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 rounded-sm border border-border bg-card p-7 transition duration-300 hover:border-gold hover:shadow-elegant">
            <Monogram name={f.name} photo={f.photo} size="h-20 w-20 text-2xl" />
            <div className="min-w-0">
              <span className="rounded-sm bg-accent px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy">Sample profile</span>
              <h2 className="mt-2 text-2xl text-navy">{f.name}</h2>
              <p className="text-base text-foreground/80">{f.role}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold-deep">{f.department}</p>
              <p className="mt-3 text-base text-muted-foreground">{f.bio}</p>
              <p className="mt-3 border-t border-border pt-3 text-sm text-foreground/75">
                <span className="font-semibold text-navy">Qualifications:</span> {f.qualifications}
              </p>
            </div>
          </Reveal>
        ))}
      </section>
    </SiteLayout>
  );
}
