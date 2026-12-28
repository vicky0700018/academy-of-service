import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { HomeSection } from "@/lib/site-data";
import { dateParts, formatDate, todayIso, useSite } from "@/lib/site-store";
import { EnquiryForm } from "./EnquiryForm";
import { Icon } from "./Icon";
import { Img } from "./Img";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";
import { Paragraphs, SectionHeading } from "./SiteLayout";
import { btnGold, btnNavy, btnOutlineLight, btnOutlineNavy, container } from "./ui";

const more = "inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-royal transition hover:gap-3 hover:text-gold-deep";

function Intro({ s }: { s: HomeSection }) {
  const { about, values } = useSite();
  return (
    <section className="py-20 sm:py-28">
      <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
        <Reveal>
          <SectionHeading eyebrow={s.subtitle} title={s.title} />
          <Paragraphs text={about.intro} className="mt-6 text-muted-foreground" />
          <Link to="/about" className={`${more} mt-8`}>
            About the academy <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </Reveal>
        <Reveal delay={120} className="relative pb-10 pr-6 sm:pr-10">
          <Img src={about.introImage} alt="Main academy building" className="aspect-[4/3] w-full rounded-sm object-cover shadow-elegant" />
          <Img src={about.secondaryImage} alt="Trainees at morning assembly" className="absolute bottom-0 right-0 aspect-[4/3] w-1/2 rounded-sm border-4 border-background object-cover shadow-elegant" />
          <span className="absolute -left-3 -top-3 -z-10 h-28 w-28 border border-gold" />
        </Reveal>
      </div>
      <div className={`${container} mt-20 grid gap-px overflow-hidden rounded-sm border border-gold/40 bg-gold/40 md:grid-cols-2`}>
        {[
          { t: "Our Vision", d: about.vision, i: "eye" },
          { t: "Our Mission", d: about.mission, i: "flag" },
        ].map((b) => (
          <Reveal key={b.t} className="bg-navy p-8 text-offwhite sm:p-12">
            <Icon name={b.i} className="h-7 w-7 text-gold" />
            <h3 className="mt-4 text-2xl">{b.t}</h3>
            <p className="mt-3 text-offwhite/75">{b.d}</p>
          </Reveal>
        ))}
      </div>
      <div className={`${container} mt-14`}>
        <p className="eyebrow text-gold-deep">Core Values</p>
        <ol className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <li key={v.id} className="border-t border-gold pt-5">
              <span className="font-display text-3xl text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-xl text-navy">{v.title}</h3>
              <p className="mt-2 text-base text-muted-foreground">{v.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Focus({ s }: { s: HomeSection }) {
  const { focusAreas } = useSite();
  return (
    <section className="bg-navy py-20 text-offwhite sm:py-24">
      <div className={container}>
        <SectionHeading eyebrow={s.subtitle} title={s.title} text={s.body} light center />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((f) => (
            <Reveal key={f.id} className="group border-gold/25 p-8 transition duration-300 hover:bg-royal/30 sm:border-l">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 text-gold transition group-hover:bg-gold group-hover:text-navy">
                <Icon name={f.icon} />
              </span>
              <h3 className="mt-5 text-xl">{f.title}</h3>
              <p className="mt-2 text-base text-offwhite/70">{f.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function DirectorBlock({ s }: { s: HomeSection }) {
  const { director } = useSite();
  return (
    <section className="py-20 sm:py-28">
      <div className={`${container} grid items-center gap-14 lg:grid-cols-[2fr_3fr]`}>
        <Reveal className="relative mx-auto w-full max-w-sm">
          <span className="absolute -bottom-4 -right-4 h-full w-full border border-gold" />
          <Img src={director.photo} alt={`Portrait of ${director.name}`} className="relative aspect-[4/5] w-full rounded-sm object-cover shadow-elegant" />
        </Reveal>
        <Reveal delay={120}>
          <SectionHeading eyebrow={s.subtitle} title={s.title} />
          <blockquote className="mt-6 border-l-2 border-gold pl-6 font-display text-2xl leading-snug text-navy sm:text-3xl">“{director.quote}”</blockquote>
          <p className="mt-6 line-clamp-4 text-muted-foreground">{director.message}</p>
          <p className="mt-6 font-display text-xl text-navy">{director.name}</p>
          <p className="text-sm uppercase tracking-[0.18em] text-gold-deep">{director.title}</p>
          <Link to="/director" className={`${more} mt-8`}>
            Read the full message <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Programs({ s }: { s: HomeSection }) {
  const { programs } = useSite();
  return (
    <section className="bg-muted py-20 sm:py-28">
      <div className={container}>
        <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <SectionHeading eyebrow={s.subtitle} title={s.title} text={s.body} />
          <Link to="/training" className={more}>
            All programs <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {programs.slice(0, 3).map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <Link to="/training/$id" params={{ id: p.id }} className="group relative block aspect-[3/4] overflow-hidden rounded-sm shadow-elegant">
                <Img src={p.image} alt={p.alt} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-linear-to-t from-navy-deep via-navy/50 to-transparent" />
                <span className="absolute inset-3 border border-gold/0 transition duration-500 group-hover:border-gold/70" />
                <span className="absolute inset-x-0 bottom-0 block p-7 text-offwhite">
                  <span className="eyebrow text-gold">{p.duration}</span>
                  <span className="mt-2 block font-display text-2xl">{p.title}</span>
                  <span className="mt-2 block text-base text-offwhite/75">{p.summary}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Facilities({ s }: { s: HomeSection }) {
  const { facilities } = useSite();
  const [first, ...rest] = facilities;
  if (!first) return null;
  return (
    <section className="py-20 sm:py-28">
      <div className={container}>
        <SectionHeading eyebrow={s.subtitle} title={s.title} text={s.body} />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal className="group relative min-h-[380px] overflow-hidden rounded-sm shadow-elegant">
            <Img src={first.image} alt={first.alt} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-linear-to-t from-navy-deep/90 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-offwhite">
              <h3 className="text-3xl">{first.title}</h3>
              <p className="mt-2 max-w-md text-offwhite/80">{first.description}</p>
            </div>
          </Reveal>
          <ul className="grid content-start divide-y divide-border">
            {rest.slice(0, 4).map((f) => (
              <li key={f.id}>
                <Reveal className="group grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-5 py-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                  <div className="overflow-hidden rounded-sm">
                    <Img src={f.image} alt={f.alt} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-110" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl text-navy">{f.title}</h3>
                    <p className="mt-1 line-clamp-2 text-base text-muted-foreground">{f.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
            <li className="pt-6">
              <Link to="/facilities" className={more}>
                Tour all facilities <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Monogram({ name, photo, size = "h-24 w-24 text-3xl" }: { name: string; photo: string; size?: string }) {
  if (photo) return <Img src={photo} alt={`Portrait of ${name}`} className={`${size} rounded-full border-2 border-gold object-cover`} />;
  const initials = name
    .split(/\s+/)
    .map((w) => w[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return <span className={`${size} flex items-center justify-center rounded-full border-2 border-gold bg-navy font-display text-gold`}>{initials}</span>;
}

function FacultyBlock({ s }: { s: HomeSection }) {
  const { faculty } = useSite();
  return (
    <section className="border-y border-border bg-card py-20 sm:py-24">
      <div className={container}>
        <SectionHeading eyebrow={s.subtitle} title={s.title} text={s.body} center />
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {faculty.slice(0, 4).map((f, i) => (
            <Reveal key={f.id} delay={i * 80} className="text-center">
              <div className="flex justify-center">
                <Monogram name={f.name} photo={f.photo} />
              </div>
              <h3 className="mt-5 text-xl text-navy">{f.name}</h3>
              <p className="text-base text-muted-foreground">{f.role}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold-deep">{f.department}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/faculty" className={more}>
            Meet the faculty <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function EventsAndNews({ s, kind }: { s: HomeSection; kind: "events" | "news" }) {
  const { events, notices } = useSite();
  const today = todayIso();
  const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
  const latest = [...notices].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  if (kind === "events") {
    return (
      <section className="py-20 sm:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-[1fr_2fr]`}>
          <div>
            <SectionHeading eyebrow={s.subtitle} title={s.title} text={s.body} />
            <Link to="/events" className={`${more} mt-8`}>
              Full calendar <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
          <ol className="relative border-l border-gold/60 pl-8">
            {upcoming.length === 0 && <li className="text-muted-foreground">No upcoming events are scheduled right now.</li>}
            {upcoming.map((e) => {
              const d = dateParts(e.date);
              return (
                <li key={e.id} className="relative pb-9 last:pb-0">
                  <span className="absolute -left-[2.35rem] top-2 h-3 w-3 rounded-full border-2 border-gold bg-background" />
                  <Reveal>
                    <Link to="/events/$id" params={{ id: e.id }} className="group grid grid-cols-[4.5rem_minmax(0,1fr)] gap-5">
                      <span className="flex h-[4.5rem] flex-col items-center justify-center rounded-sm bg-navy text-offwhite transition group-hover:bg-royal">
                        <span className="font-display text-2xl leading-none">{d.day}</span>
                        <span className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-gold">
                          {d.month} {d.year}
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="text-xs uppercase tracking-[0.2em] text-gold-deep">{e.category}</span>
                        <span className="block font-display text-xl text-navy transition group-hover:text-royal">{e.title}</span>
                        <span className="block text-base text-muted-foreground">
                          {e.time} · {e.location}
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    );
  }
  return (
    <section className="bg-muted py-20 sm:py-28">
      <div className={container}>
        <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <SectionHeading eyebrow={s.subtitle} title={s.title} text={s.body} />
          <Link to="/news" className={more}>
            All news & notices <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-x-12 md:grid-cols-2">
          {latest.map((n) => (
            <Reveal key={n.id}>
              <Link to="/news/$id" params={{ id: n.id }} className="group block border-t border-border py-6">
                <span className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em]">
                  <span className="rounded-sm bg-navy px-2 py-1 text-gold">{n.category}</span>
                  <span className="text-muted-foreground">{formatDate(n.date)}</span>
                </span>
                <span className="mt-3 block font-display text-xl text-navy transition group-hover:text-royal">{n.title}</span>
                <span className="mt-1 block text-base text-muted-foreground">{n.summary}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryBlock({ s }: { s: HomeSection }) {
  const { gallery } = useSite();
  const items = gallery.slice(0, 6);
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 sm:py-28">
      <div className={container}>
        <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <SectionHeading eyebrow={s.subtitle} title={s.title} text={s.body} />
          <Link to="/gallery" className={more}>
            Open gallery <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
          {items.map((g, i) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`View image: ${g.caption}`}
              className={`group relative overflow-hidden rounded-sm cursor-pointer ${i === 0 ? "col-span-2 md:row-span-2" : ""} ${i === 5 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <Img src={g.image} alt={g.alt} className={`h-full w-full object-cover transition duration-700 group-hover:scale-110 ${i === 0 ? "aspect-[4/3] md:aspect-auto" : "aspect-[4/3]"}`} />
              <span className="absolute inset-0 flex items-end bg-linear-to-t from-navy-deep/85 to-transparent p-4 text-left text-sm text-offwhite opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                {g.caption}
              </span>
            </button>
          ))}
        </div>
      </div>
      {open !== null && <Lightbox images={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Milestones({ s }: { s: HomeSection }) {
  const { milestones, stats } = useSite();
  return (
    <section className="bg-navy py-20 text-offwhite sm:py-28">
      <div className={container}>
        <SectionHeading eyebrow={s.subtitle} title={s.title} text={s.body} light center />
        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-0">
          {milestones.map((m) => (
            <li key={m.id} className="relative md:px-6">
              <Reveal>
                <span className="hidden h-px w-full bg-gold/50 md:block" />
                <span className="hidden h-3 w-3 -translate-y-[7px] rounded-full bg-gold md:block" />
                <p className="font-display text-3xl text-gold md:mt-4">{m.year}</p>
                <h3 className="mt-2 text-xl">{m.title}</h3>
                <p className="mt-2 text-base text-offwhite/70">{m.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        {stats.length > 0 && (
          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-gold/40 bg-gold/40 lg:grid-cols-4">
            {stats.map((st) => (
              <div key={st.id} className="bg-navy-deep p-7 text-center">
                <dd className="font-display text-4xl text-gold sm:text-5xl">{st.value}</dd>
                <dt className="mt-2 text-sm text-offwhite/70">{st.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

function Cta({ s }: { s: HomeSection }) {
  return (
    <section className="relative overflow-hidden bg-royal py-20 text-offwhite">
      <img src="/images/hero-parade.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className={`${container} relative`}>
        <Reveal className="mx-auto max-w-3xl border border-gold/60 bg-navy/80 p-10 text-center backdrop-blur-sm sm:p-14">
          <p className="eyebrow text-gold">{s.subtitle}</p>
          <h2 className="mt-3 text-3xl sm:text-5xl">{s.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-offwhite/80">{s.body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/admissions" className={btnGold}>
              Admission Enquiry
            </Link>
            <Link to="/training" className={btnOutlineLight}>
              View Programs
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactDetails() {
  const { settings } = useSite();
  const rows = [
    { i: "mapPin", t: "Address", v: settings.location },
    { i: "phone", t: "Phone", v: settings.phone },
    { i: "mail", t: "Email", v: settings.email },
    { i: "clock", t: "Office hours", v: settings.officeHours },
  ].filter((r) => r.v.trim());
  return (
    <div>
      <ul className="grid gap-6">
        {rows.map((r) => (
          <li key={r.t} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold">
              <Icon name={r.i} />
            </span>
            <span className="min-w-0">
              <span className="eyebrow block text-gold-deep">{r.t}</span>
              <span className="mt-1 block break-words text-lg text-navy">{r.v}</span>
            </span>
          </li>
        ))}
      </ul>
      {settings.location.trim() && (
        <a
          href={settings.mapUrl.trim() || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.location)}`}
          target="_blank"
          rel="noreferrer"
          className={`${btnOutlineNavy} mt-8`}
        >
          <Icon name="external" className="h-4 w-4" /> Open in Maps
        </a>
      )}
      <p className="mt-6 text-sm text-muted-foreground">Contact details shown are editable placeholders for this demo.</p>
    </div>
  );
}

function ContactBlock({ s }: { s: HomeSection }) {
  return (
    <section className="py-20 sm:py-28">
      <div className={`${container} grid gap-14 lg:grid-cols-2`}>
        <Reveal>
          <SectionHeading eyebrow={s.subtitle} title={s.title} text={s.body} />
          <div className="mt-10">
            <ContactDetails />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <EnquiryForm type="Contact" />
        </Reveal>
      </div>
    </section>
  );
}

function Custom({ s }: { s: HomeSection }) {
  return (
    <section className="py-20">
      <Reveal className={`${container} max-w-4xl text-center`}>
        <SectionHeading eyebrow={s.subtitle} title={s.title} center />
        <Paragraphs text={s.body} className="mt-6 text-lg text-muted-foreground" />
        <Link to="/contact" className={`${btnNavy} mt-8`}>
          Get in touch
        </Link>
      </Reveal>
    </section>
  );
}

export function HomeSections() {
  const { sections } = useSite();
  const ordered = [...sections].filter((s) => s.enabled).sort((a, b) => a.order - b.order);
  return (
    <>
      {ordered.map((s) => {
        switch (s.type) {
          case "intro":
            return <Intro key={s.id} s={s} />;
          case "focus":
            return <Focus key={s.id} s={s} />;
          case "director":
            return <DirectorBlock key={s.id} s={s} />;
          case "programs":
            return <Programs key={s.id} s={s} />;
          case "facilities":
            return <Facilities key={s.id} s={s} />;
          case "faculty":
            return <FacultyBlock key={s.id} s={s} />;
          case "events":
            return <EventsAndNews key={s.id} s={s} kind="events" />;
          case "news":
            return <EventsAndNews key={s.id} s={s} kind="news" />;
          case "gallery":
            return <GalleryBlock key={s.id} s={s} />;
          case "milestones":
            return <Milestones key={s.id} s={s} />;
          case "cta":
            return <Cta key={s.id} s={s} />;
          case "contact":
            return <ContactBlock key={s.id} s={s} />;
          default:
            return <Custom key={s.id} s={s} />;
        }
      })}
    </>
  );
}
