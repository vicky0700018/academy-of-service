import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/site/Icon";
import { Img } from "@/components/site/Img";
import { Reveal } from "@/components/site/Reveal";
import { PageHero, Paragraphs, SectionHeading, SiteLayout } from "@/components/site/SiteLayout";
import { btnNavy, container } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Academy", "Introduction, vision, mission, values and history of the academy."),
  component: AboutPage,
});

function AboutPage() {
  const { about, values, director, milestones } = useSite();
  return (
    <SiteLayout>
      <PageHero eyebrow="About Academy" title="An Institution Built on Character" text="Who we are, what we stand for and how we prepare trainees for public service." image={about.historyImage} />
      <section className={`${container} grid items-center gap-14 py-20 lg:grid-cols-2`}>
        <Reveal>
          <SectionHeading eyebrow="Introduction" title="Education, Discipline and Service" />
          <Paragraphs text={about.intro} className="mt-6 text-muted-foreground" />
        </Reveal>
        <Reveal delay={100} className="grid grid-cols-2 gap-4">
          <Img src={about.introImage} alt="Main academy building" className="col-span-2 aspect-[16/9] w-full rounded-sm object-cover shadow-elegant" />
          <Img src={about.secondaryImage} alt="Trainees at morning assembly" className="aspect-square w-full rounded-sm object-cover" />
          <div className="flex flex-col justify-center rounded-sm border border-gold/50 bg-navy p-6 text-offwhite">
            <Icon name="award" className="h-7 w-7 text-gold" />
            <p className="mt-3 font-display text-xl">Sample content</p>
            <p className="mt-1 text-sm text-offwhite/70">All text and images on this page can be edited in the admin panel.</p>
          </div>
        </Reveal>
      </section>
      <section className="bg-navy py-20 text-offwhite">
        <div className={`${container} grid gap-12 md:grid-cols-2`}>
          <Reveal>
            <p className="eyebrow text-gold">Vision</p>
            <p className="mt-4 font-display text-2xl leading-snug sm:text-3xl">{about.vision}</p>
          </Reveal>
          <Reveal delay={100} className="md:border-l md:border-gold/40 md:pl-12">
            <p className="eyebrow text-gold">Mission</p>
            <p className="mt-4 font-display text-2xl leading-snug sm:text-3xl">{about.mission}</p>
          </Reveal>
        </div>
      </section>
      <section className={`${container} py-20`}>
        <SectionHeading eyebrow="Core Values" title="What Guides Us" center />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.id} delay={i * 80} className="rounded-sm border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
              <span className="font-display text-4xl text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-2xl text-navy">{v.title}</h3>
              <p className="mt-2 text-base text-muted-foreground">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-muted py-20">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-[1fr_2fr]`}>
          <Img src={director.photo} alt={`Portrait of ${director.name}`} className="mx-auto aspect-[4/5] w-full max-w-xs rounded-sm border border-gold/50 object-cover shadow-elegant" />
          <Reveal>
            <SectionHeading eyebrow="Director's Message" title={director.name} />
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-gold-deep">{director.title}</p>
            <blockquote className="mt-6 border-l-2 border-gold pl-6 font-display text-2xl text-navy">“{director.quote}”</blockquote>
            <Link to="/director" className={`${btnNavy} mt-8`}>
              Read Director's Message
            </Link>
          </Reveal>
        </div>
      </section>
      <section className={`${container} grid gap-14 py-20 lg:grid-cols-2`}>
        <Reveal>
          <SectionHeading eyebrow="History" title="Our Journey So Far" />
          <Paragraphs text={about.history} className="mt-6 text-muted-foreground" />
          <Img src={about.historyImage} alt="Academy campus and training grounds" className="mt-8 aspect-[16/9] w-full rounded-sm object-cover shadow-elegant" />
        </Reveal>
        <ol className="relative border-l border-gold/60 pl-8">
          {milestones.map((m) => (
            <li key={m.id} className="relative pb-10 last:pb-0">
              <span className="absolute -left-[2.35rem] top-2 h-3 w-3 rounded-full bg-gold" />
              <Reveal>
                <p className="font-display text-2xl text-gold-deep">{m.year}</p>
                <h3 className="mt-1 text-xl text-navy">{m.title}</h3>
                <p className="mt-1 text-base text-muted-foreground">{m.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </SiteLayout>
  );
}
