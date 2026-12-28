import { useEffect } from "react";
import { Icon } from "./Icon";
import { Img } from "./Img";

export interface LightboxImage {
  image: string;
  alt: string;
  caption: string;
}

export function Lightbox({
  images,
  index,
  onChange,
  onClose,
}: {
  images: LightboxImage[];
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const count = images.length;
  const current = images[index];
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % count);
      if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, count, onChange, onClose]);
  if (!current) return null;
  const navBtn =
    "absolute top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-navy/70 text-offwhite transition hover:bg-gold hover:text-navy cursor-pointer";
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button type="button" aria-label="Close image viewer" onClick={onClose} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-offwhite transition hover:bg-gold hover:text-navy cursor-pointer">
        <Icon name="close" />
      </button>
      <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <Img src={current.image} alt={current.alt} eager className="max-h-[78vh] w-auto max-w-full rounded-sm border border-gold/40 object-contain" />
        <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-offwhite/85">
          <span>{current.caption}</span>
          <span className="text-gold">
            {index + 1} / {count}
          </span>
        </figcaption>
      </figure>
      {count > 1 && (
        <>
          <button type="button" aria-label="Previous image" className={`${navBtn} left-3 sm:left-6`} onClick={(e) => { e.stopPropagation(); onChange((index - 1 + count) % count); }}>
            <Icon name="chevronLeft" />
          </button>
          <button type="button" aria-label="Next image" className={`${navBtn} right-3 sm:right-6`} onClick={(e) => { e.stopPropagation(); onChange((index + 1) % count); }}>
            <Icon name="chevronRight" />
          </button>
        </>
      )}
    </div>
  );
}
