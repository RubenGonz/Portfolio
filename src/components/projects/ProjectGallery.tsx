"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";

interface Props {
  images: { src: string; alt: string }[];
}

export const ProjectGallery = ({ images }: Props) => {
  const t = useTranslations("gallery");
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [mainLoaded, setMainLoaded] = useState(false);
  const [thumbsLoaded, setThumbsLoaded] = useState<boolean[]>(() => images.map(() => false));
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMainLoaded(false);
  }, [active]);

  // While the lightbox is open: lock body scroll, move focus in, restore on close.
  useEffect(() => {
    if (!lightbox) return;
    const trigger = triggerRef.current; // captured for the cleanup closure
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [lightbox]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + images.length) % images.length);
      // Trap Tab within the dialog so focus can't escape to the page behind it.
      if (e.key === "Tab") {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, images.length]);

  if (!images.length) return null;

  return (
    <>
      <div className="flex flex-col gap-3">
        <button
          ref={triggerRef}
          onClick={() => setLightbox(true)}
          className="relative w-full aspect-video overflow-hidden border-2 border-line/15 cursor-zoom-in group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
          aria-label={t("expandImage")}
        >
          <div className={`img-skeleton${mainLoaded ? " loaded" : ""}`} aria-hidden="true" />
          <Image
            src={images[active].src}
            alt={images[active].alt}
            fill
            className="object-cover object-top transition-opacity duration-300"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            onLoad={() => setMainLoaded(true)}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
            <span className="font-mono text-[10px] tracking-widest uppercase text-white/60 group-hover:text-white/90 transition-colors duration-200 bg-black/30 px-2 py-1">
              {t("expand")}
            </span>
          </div>
        </button>

        {images.length > 1 && (
          <div className="flex gap-2">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`relative flex-1 aspect-video overflow-hidden border transition-all duration-200 cursor-pointer
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50
                  ${i === active
                    ? "border-brand/60 opacity-100"
                    : "border-line/8 opacity-40 hover:opacity-70"
                  }`}
              >
                <div className={`img-skeleton${thumbsLoaded[i] ? " loaded" : ""}`} aria-hidden="true" />
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover object-top"
                  sizes="15vw"
                  onLoad={() => setThumbsLoaded((prev) => { const n = [...prev]; n[i] = true; return n; })}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={images[active].alt}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightbox(false)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] mx-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[active].src}
              alt={images[active].alt}
              width={1280}
              height={720}
              className="object-contain w-full h-full max-h-[85vh]"
              priority
            />

            <button
              ref={closeBtnRef}
              onClick={() => setLightbox(false)}
              className="absolute -top-10 right-0 font-mono text-xs text-white/50 hover:text-white transition-colors tracking-widest uppercase cursor-pointer"
            >
              {t("close")}
            </button>

            {images.length > 1 && (
              <>
                <button
                  onClick={() => setActive((i) => (i - 1 + images.length) % images.length)}
                  aria-label={t("previous")}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 font-mono text-xs text-white/50 hover:text-white transition-colors p-2 cursor-pointer"
                >
                  ←
                </button>
                <button
                  onClick={() => setActive((i) => (i + 1) % images.length)}
                  aria-label={t("next")}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 font-mono text-xs text-white/50 hover:text-white transition-colors p-2 cursor-pointer"
                >
                  →
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[11px] text-white/70 tracking-widest">
              {active + 1} / {images.length}
            </div>
          )}
        </div>
      )}
    </>
  );
};
