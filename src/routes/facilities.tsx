import { createFileRoute } from "@tanstack/react-router";
import { Img } from "@/components/site/Img";
import { Reveal } from "@/components/site/Reveal";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { container } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/facilities")({
  head: () => pageHead("Facilities", "Classrooms, library, auditorium, fitness centre and training grounds."),
  component: FacilitiesPage,
});

function FacilitiesPage() {
  const { facilities } = useSite();
  return (
    <SiteLayout>
      <PageHero eyebrow="Campus Facilities" title="Spaces Designed for Learning" text="A campus that supports study, fitness and reflection." image="/images/facility-library.jpg" />
      <section className={`${container} grid gap-20 py-20`}>
        {facilities.map((f, i) => (
          <Reveal key={f.id} className="grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
            <div className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
              <span className={`absolute -top-3 h-24 w-24 border border-gold ${i % 2 ? "-right-3" : "-left-3"}`} />
              <Img src={f.image} alt={f.alt} className="relative aspect-[16/10] w-full rounded-sm object-cover shadow-elegant" />
            </div>
            <div>
              <span className="font-display text-5xl text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-2 text-3xl text-navy sm:text-4xl">{f.title}</h2>
              <p className="mt-4 text-lg text-muted-foreground">{f.description}</p>
            </div>
          </Reveal>
        ))}
      </section>
    </SiteLayout>
  );
}
