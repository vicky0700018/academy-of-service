import { createFileRoute, Link } from "@tanstack/react-router";
import { Img } from "@/components/site/Img";
import { PageHero, SectionHeading, SiteLayout } from "@/components/site/SiteLayout";
import { container } from "@/components/site/ui";
import type { EventItem } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";
import { dateParts, todayIso, useSite } from "@/lib/site-store";

export const Route = createFileRoute("/events/")({
  head: () => pageHead("Events", "Upcoming and past academy events and training schedules."),
  component: EventsPage,
});

function EventCard({ e, past }: { e: EventItem; past: boolean }) {
  const d = dateParts(e.date);
  return (
    <Link to="/events/$id" params={{ id: e.id }} className={`group grid overflow-hidden rounded-sm border border-border bg-card transition duration-300 hover:border-gold hover:shadow-elegant sm:grid-cols-[14rem_minmax(0,1fr)] ${past ? "opacity-85" : ""}`}>
      <div className="relative overflow-hidden">
        <Img src={e.image} alt={e.alt} className="aspect-[16/10] h-full w-full object-cover transition duration-700 group-hover:scale-110 sm:aspect-auto" />
        <span className="absolute left-3 top-3 flex flex-col items-center rounded-sm bg-navy px-3 py-2 text-offwhite">
          <span className="font-display text-2xl leading-none">{d.day}</span>
          <span className="text-[0.65rem] uppercase tracking-[0.18em] text-gold">
            {d.month} {d.year}
          </span>
        </span>
      </div>
      <div className="p-6">
        <span className="text-xs uppercase tracking-[0.2em] text-gold-deep">{e.category}</span>
        <h3 className="mt-1 text-2xl text-navy transition group-hover:text-royal">{e.title}</h3>
        <p className="mt-2 text-base text-muted-foreground">{e.summary}</p>
        <p className="mt-3 text-sm text-foreground/70">
          {e.time} · {e.location}
        </p>
      </div>
    </Link>
  );
}

function EventsPage() {
  const { events } = useSite();
  const today = todayIso();
  const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <SiteLayout>
      <PageHero eyebrow="Events" title="Events & Training Schedules" text="Ceremonies, seminars, sports and assessment schedules." image="/images/gallery-sports.jpg" />
      <section className={`${container} py-20`}>
        <SectionHeading eyebrow="Calendar" title="Upcoming Events" />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {upcoming.length === 0 && <p className="text-muted-foreground">No upcoming events are scheduled right now.</p>}
          {upcoming.map((e) => (
            <EventCard key={e.id} e={e} past={false} />
          ))}
        </div>
        <div className="gold-rule my-16" />
        <SectionHeading eyebrow="Archive" title="Past Events" />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {past.length === 0 && <p className="text-muted-foreground">No past events to show.</p>}
          {past.map((e) => (
            <EventCard key={e.id} e={e} past />
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
