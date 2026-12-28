import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Img } from "@/components/site/Img";
import { Lightbox } from "@/components/site/Lightbox";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { container } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/gallery")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const c = search["category"];
    return typeof c === "string" && c ? { category: c } : {};
  },
  head: () => pageHead("Gallery", "Photographs of campus life, training, events and community service."),
  component: GalleryPage,
});

function GalleryPage() {
  const { gallery, galleryCategories } = useSite();
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [open, setOpen] = useState<number | null>(null);
  const active = category ?? "All";
  const items = active === "All" ? gallery : gallery.filter((g) => g.category === active);
  const setCategory = (c: string) => {
    setOpen(null);
    void navigate({ to: ".", search: c === "All" ? {} : { category: c }, replace: true, resetScroll: false });
  };
  return (
    <SiteLayout>
      <PageHero eyebrow="Gallery" title="Moments From Campus" text="Training, ceremonies, community service and everyday life at the academy." image="/images/gallery-ceremony.jpg" />
      <section className={`${container} py-16`}>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
          {["All", ...galleryCategories.map((c) => c.name)].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === active}
              onClick={() => setCategory(c)}
              className={`rounded-sm border px-5 py-2 text-sm font-semibold uppercase tracking-[0.14em] transition cursor-pointer ${c === active ? "border-navy bg-navy text-gold" : "border-border bg-card text-navy hover:border-gold"}`}
            >
              {c}
            </button>
          ))}
        </div>
        {items.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">No images in this category yet.</p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((g, i) => (
              <button key={g.id} type="button" onClick={() => setOpen(i)} aria-label={`View image: ${g.caption}`} className="group relative overflow-hidden rounded-sm shadow-elegant cursor-pointer">
                <Img src={g.image} alt={g.alt} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-navy-deep/90 to-transparent p-4 pt-12 text-left text-offwhite">
                  <span className="font-display text-lg">{g.caption}</span>
                  <span className="text-xs uppercase tracking-[0.18em] text-gold">{g.category}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
      {open !== null && <Lightbox images={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </SiteLayout>
  );
}
