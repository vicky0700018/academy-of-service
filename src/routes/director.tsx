import { createFileRoute } from "@tanstack/react-router";
import { Img } from "@/components/site/Img";
import { PageHero, Paragraphs, SiteLayout } from "@/components/site/SiteLayout";
import { container } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/director")({
  head: () => pageHead("Director's Message", "A message from the academy's founder and director."),
  component: DirectorPage,
});

function DirectorPage() {
  const { director } = useSite();
  return (
    <SiteLayout>
      <PageHero eyebrow="Leadership" title="Director's Message" />
      <section className={`${container} grid gap-14 py-20 lg:grid-cols-[2fr_3fr]`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative mx-auto max-w-sm">
            <span className="absolute -bottom-4 -right-4 h-full w-full border border-gold" />
            <Img src={director.photo} alt={`Portrait of ${director.name}`} className="relative aspect-[4/5] w-full rounded-sm object-cover shadow-elegant" />
          </div>
          <div className="mx-auto mt-10 max-w-sm">
            <h2 className="text-2xl text-navy">{director.name}</h2>
            <p className="text-sm uppercase tracking-[0.18em] text-gold-deep">{director.title}</p>
            <p className="mt-4 text-base text-muted-foreground">{director.profile}</p>
          </div>
        </div>
        <article>
          <blockquote className="border-l-2 border-gold pl-6 font-display text-3xl leading-snug text-navy sm:text-4xl">“{director.quote}”</blockquote>
          <Paragraphs text={director.message} className="mt-10 text-lg text-foreground/85" />
          <p className="mt-10 font-display text-2xl text-navy">{director.name}</p>
          <p className="text-muted-foreground">{director.title}</p>
        </article>
      </section>
    </SiteLayout>
  );
}
