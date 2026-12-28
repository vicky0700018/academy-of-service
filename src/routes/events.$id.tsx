import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/site/Icon";
import { Img } from "@/components/site/Img";
import { NotFoundBlock, PageHero, Paragraphs, SiteLayout } from "@/components/site/SiteLayout";
import { container } from "@/components/site/ui";
import { useHydrated } from "@/lib/auth";
import { pageHead } from "@/lib/seo";
import { formatDate, todayIso, useSite } from "@/lib/site-store";

export const Route = createFileRoute("/events/$id")({
  head: () => pageHead("Event Details", "Date, time, venue and description of an academy event."),
  component: EventPage,
});

function EventPage() {
  const { id } = Route.useParams();
  const { events } = useSite();
  const hydrated = useHydrated();
  const e = events.find((x) => x.id === id);
  if (!e) return <SiteLayout>{hydrated ? <NotFoundBlock label="Event" backTo="/events" backLabel="All events" /> : <div className="min-h-[60vh]" />}</SiteLayout>;
  const past = e.date < todayIso();
  return (
    <SiteLayout>
      <PageHero eyebrow={`${past ? "Past event" : "Upcoming event"} · ${e.category}`} title={e.title} text={e.summary} />
      <section className={`${container} grid gap-12 py-20 lg:grid-cols-[3fr_2fr]`}>
        <article>
          <Link to="/events" className="inline-flex items-center gap-2 text-sm font-semibold text-royal hover:text-gold-deep">
            <Icon name="chevronLeft" className="h-4 w-4" /> All events
          </Link>
          <Img src={e.image} alt={e.alt} className="mt-8 aspect-[16/9] w-full rounded-sm object-cover shadow-elegant" />
          <Paragraphs text={e.description} className="mt-8 text-lg text-muted-foreground" />
        </article>
        <aside className="h-fit rounded-sm border border-gold/50 bg-navy p-8 text-offwhite shadow-elegant">
          <p className="eyebrow text-gold">Event details</p>
          <ul className="mt-6 grid gap-5">
            <li className="flex gap-3">
              <Icon name="calendar" className="mt-0.5 text-gold" /> {formatDate(e.date)}
            </li>
            <li className="flex gap-3">
              <Icon name="clock" className="mt-0.5 text-gold" /> {e.time}
            </li>
            <li className="flex gap-3">
              <Icon name="mapPin" className="mt-0.5 text-gold" /> {e.location}
            </li>
          </ul>
        </aside>
      </section>
    </SiteLayout>
  );
}
