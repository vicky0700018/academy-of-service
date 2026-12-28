import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { useSite } from "@/lib/site-store";
import { Emblem } from "./Emblem";
import { Icon } from "./Icon";
import { container } from "./ui";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Academy" },
  { to: "/training", label: "Training Programs" },
  { to: "/admissions", label: "Admissions" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

const MORE = [
  { to: "/director", label: "Director's Message" },
  { to: "/faculty", label: "Faculty" },
  { to: "/facilities", label: "Facilities" },
  { to: "/events", label: "Events" },
  { to: "/news", label: "News & Notices" },
] as const;

function Header() {
  const { settings } = useSite();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-gold/30 bg-navy text-offwhite shadow-elegant">
      <div className={`${container} flex items-center justify-between gap-4 py-3`}>
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Emblem className="h-12 w-12 shrink-0" />
          <span className="min-w-0">
            <span className="block truncate font-display text-xl leading-tight tracking-wide sm:text-2xl">{settings.name}</span>
            <span className="eyebrow block truncate text-[0.6rem] text-gold">{settings.tagline}</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="relative px-3 py-2 text-sm font-semibold uppercase tracking-[0.12em] text-offwhite/80 transition hover:text-gold after:absolute after:inset-x-3 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100"
              activeProps={{ className: "!text-gold after:!scale-x-100", "aria-current": "page" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold/50 text-gold transition hover:bg-gold hover:text-navy lg:hidden cursor-pointer"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-gold/20 bg-navy-deep lg:hidden">
          <div className={`${container} grid gap-1 py-4`}>
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                onClick={() => setOpen(false)}
                className="rounded-sm px-3 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-offwhite/85 transition hover:bg-royal/40"
                activeProps={{ className: "!text-gold bg-royal/30", "aria-current": "page" }}
              >
                {n.label}
              </Link>
            ))}
            <div className="gold-rule my-2" />
            <div className="grid grid-cols-2 gap-1">
              {MORE.map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-sm px-3 py-2 text-sm text-offwhite/70 transition hover:text-gold">
                  {n.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const { settings } = useSite();
  const socials = [
    { name: "instagram", label: "Instagram", href: settings.instagram },
    { name: "facebook", label: "Facebook", href: settings.facebook },
    { name: "youtube", label: "YouTube", href: settings.youtube },
    { name: "linkedin", label: "LinkedIn", href: settings.linkedin },
  ].filter((s) => s.href.trim());
  const linkCls = "text-offwhite/75 transition hover:text-gold";
  return (
    <footer className="border-t border-gold/40 bg-navy-deep text-offwhite">
      <div className={`${container} grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]`}>
        <div>
          <div className="flex items-center gap-3">
            <Emblem className="h-14 w-14" />
            <div>
              <p className="font-display text-2xl">{settings.name}</p>
              <p className="eyebrow text-[0.65rem] text-gold">{settings.tagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-base text-offwhite/75">{settings.footerAbout}</p>
          <p className="mt-3 text-sm text-offwhite/55">{settings.academyType}</p>
        </div>
        <div>
          <h2 className="eyebrow text-gold">Explore</h2>
          <ul className="mt-5 grid gap-2.5 text-base">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={linkCls}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-gold">Quick Links</h2>
          <ul className="mt-5 grid gap-2.5 text-base">
            {MORE.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={linkCls}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/admin/login" className="inline-flex items-center gap-2 text-gold transition hover:text-gold-soft">
                <Icon name="settings" className="h-4 w-4" /> Admin Login
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-gold">Contact</h2>
          <ul className="mt-5 grid gap-3 text-base text-offwhite/75">
            {settings.location && (
              <li className="flex gap-3">
                <Icon name="mapPin" className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <span>{settings.location}</span>
              </li>
            )}
            {settings.phone && (
              <li className="flex gap-3">
                <Icon name="phone" className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <span>{settings.phone}</span>
              </li>
            )}
            {settings.email && (
              <li className="flex gap-3">
                <Icon name="mail" className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <span className="break-all">{settings.email}</span>
              </li>
            )}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {socials.length === 0 ? (
              <p className="text-sm text-offwhite/50">Social links can be added from the admin panel.</p>
            ) : (
              socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold transition hover:-translate-y-0.5 hover:bg-gold hover:text-navy">
                  <Icon name={s.name} className="h-4 w-4" />
                </a>
              ))
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-gold/20">
        <div className={`${container} grid gap-2 py-6 text-sm text-offwhite/60 md:grid-cols-[1fr_auto] md:items-center`}>
          <p>
            © {settings.name}. {settings.footerNote}
          </p>
          <p className="font-semibold text-gold">Designed and development by SOSynch Ai Tech</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingButtons() {
  const { settings } = useSite();
  const [notice, setNotice] = useState<string | null>(null);
  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 6000);
    return () => window.clearTimeout(t);
  }, [notice]);
  const digits = (v: string) => v.replace(/[^\d+]/g, "");
  const items = [
    {
      key: "instagram",
      label: "Instagram",
      href: settings.instagram.trim(),
      tone: "bg-royal text-offwhite",
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      href: settings.whatsapp.trim() ? `https://wa.me/${digits(settings.whatsapp).replace("+", "")}` : "",
      tone: "bg-success text-offwhite",
    },
    {
      key: "phone",
      label: "Call",
      href: settings.callNumber.trim() ? `tel:${digits(settings.callNumber)}` : "",
      tone: "bg-gold text-navy",
    },
  ];
  const cls = (tone: string) =>
    `group relative flex h-12 w-12 items-center justify-center rounded-full border border-offwhite/30 shadow-elegant transition duration-300 hover:-translate-y-1 hover:scale-105 cursor-pointer ${tone}`;
  const tip = (label: string) => (
    <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-sm bg-navy px-2.5 py-1 text-xs font-semibold text-offwhite opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
      {label}
    </span>
  );
  return (
    <div className="fixed bottom-5 right-4 z-30 flex flex-col items-end gap-3 sm:right-6">
      {notice && (
        <div role="status" className="max-w-[16rem] rounded-sm border border-gold/60 bg-navy p-3 text-sm text-offwhite shadow-elegant">
          {notice}
        </div>
      )}
      {items.map((it) =>
        it.href ? (
          <a key={it.key} href={it.href} target={it.key === "phone" ? undefined : "_blank"} rel="noreferrer" aria-label={it.label} className={cls(it.tone)}>
            <Icon name={it.key} />
            {tip(it.label)}
          </a>
        ) : (
          <button
            key={it.key}
            type="button"
            aria-label={it.label}
            className={cls(it.tone)}
            onClick={() => setNotice(`${it.label} is not set up yet. Add the details in Admin → Social & Floating Buttons.`)}
          >
            <Icon name={it.key} />
            {tip(it.label)}
          </button>
        ),
      )}
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text?: string; image?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy text-offwhite">
      {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />}
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className={`${container} relative py-20 sm:py-28`}>
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-offwhite/80">{text}</p>}
        <div className="mt-8 h-px w-24 bg-gold" />
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text, light = false, center = false }: { eyebrow?: string; title: string; text?: string; light?: boolean; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className={`eyebrow ${light ? "text-gold" : "text-gold-deep"}`}>{eyebrow}</p>}
      <h2 className={`mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] ${light ? "text-offwhite" : "text-navy"}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg ${light ? "text-offwhite/75" : "text-muted-foreground"}`}>{text}</p>}
    </div>
  );
}

export function Paragraphs({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`grid gap-4 ${className}`}>
      {text
        .split(/\n\s*\n/)
        .filter((p) => p.trim())
        .map((p, i) => (
          <p key={i}>{p}</p>
        ))}
    </div>
  );
}

export function NotFoundBlock({ label, backTo, backLabel }: { label: string; backTo: "/training" | "/events" | "/news"; backLabel: string }) {
  return (
    <section className={`${container} py-28 text-center`}>
      <h1 className="text-4xl text-navy">{label} not found</h1>
      <p className="mt-4 text-muted-foreground">It may have been removed or renamed in the admin panel.</p>
      <Link to={backTo} className="mt-8 inline-flex items-center gap-2 font-semibold text-royal hover:text-gold-deep">
        <Icon name="chevronLeft" className="h-4 w-4" /> {backLabel}
      </Link>
    </section>
  );
}
