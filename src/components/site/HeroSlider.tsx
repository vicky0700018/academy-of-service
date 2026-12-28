import { useCallback, useEffect, useState } from "react";
import { useSite } from "@/lib/site-store";
import { Icon } from "./Icon";
import { Img } from "./Img";
import { SmartLink } from "./SmartLink";
import { btnGold, btnOutlineLight, container } from "./ui";

export function HeroSlider() {
  const { banners } = useSite();
  const count = banners.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((d: number) => setIndex((i) => (count ? (i + d + count) % count : 0)), [count]);

  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [index, count]);

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => go(1), 6500);
    return () => window.clearInterval(t);
  }, [paused, count, go]);

  if (!count) {
    return (
      <section className="bg-navy py-28 text-center text-offwhite">
        <p className="text-offwhite/70">No banners yet. Add one from the admin panel.</p>
      </section>
    );
  }
  const ctrl =
    "flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-navy/50 text-offwhite backdrop-blur-sm transition hover:bg-gold hover:text-navy cursor-pointer";
  return (
    <section aria-roledescription="carousel" aria-label="Academy highlights" className="relative isolate h-[78vh] min-h-[560px] max-h-[820px] overflow-hidden bg-navy text-offwhite">
      {banners.map((b, i) => (
        <div key={b.id} aria-hidden={i !== index} className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}>
          <Img src={b.image} alt={b.alt} eager={i === 0} className={`h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${i === index ? "scale-105" : "scale-100"}`} />
        </div>
      ))}
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-navy-deep/90 to-transparent" />
      <div className={`${container} relative flex h-full flex-col justify-center pb-16`}>
        {banners.map((b, i) => (
          <div key={b.id} hidden={i !== index} className="max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span className="h-px w-10 bg-gold" /> Professional Training Institution
            </p>
            {i === 0 ? (
              <h1 className="mt-5 text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">{b.heading}</h1>
            ) : (
              <p className="mt-5 font-display text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">{b.heading}</p>
            )}
            <p className="mt-6 max-w-2xl text-lg text-offwhite/85 sm:text-xl">{b.text}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              {b.cta1Label && (
                <SmartLink href={b.cta1Link} className={btnGold}>
                  {b.cta1Label} <Icon name="arrowRight" className="h-4 w-4" />
                </SmartLink>
              )}
              {b.cta2Label && (
                <SmartLink href={b.cta2Link} className={btnOutlineLight}>
                  {b.cta2Label}
                </SmartLink>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className={`${container} absolute inset-x-0 bottom-6 flex items-center justify-between gap-4`}>
        <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
          {banners.map((b, i) => (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1} of ${count}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${i === index ? "w-10 bg-gold" : "w-5 bg-offwhite/45 hover:bg-offwhite"}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className={ctrl} aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused((p) => !p)}>
            <Icon name={paused ? "play" : "pause"} className="h-4 w-4" />
          </button>
          <button type="button" className={ctrl} aria-label="Previous slide" onClick={() => go(-1)}>
            <Icon name="chevronLeft" />
          </button>
          <button type="button" className={ctrl} aria-label="Next slide" onClick={() => go(1)}>
            <Icon name="chevronRight" />
          </button>
        </div>
      </div>
    </section>
  );
}
