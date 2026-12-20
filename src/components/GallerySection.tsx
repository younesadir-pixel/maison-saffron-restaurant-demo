"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GALLERY_PHOTOS } from "@/lib/seed-data";

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section id="gallery" className="relative bg-obsidian py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                Visual Journal
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-normal text-cream sm:text-5xl">
              An Atmosphere of <span className="italic text-gold">Warmth</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Step inside our Gauthier salon—where brass lanterns, sculpted plaster, and
            plated artistry converge. Click any image to view in full screen.
          </p>
        </motion.div>

        {/* Sleek Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {GALLERY_PHOTOS.map((photo, index) => {
            const layoutClass =
              photo.span === "tall"
                ? "lg:row-span-2 min-h-[340px] lg:min-h-[560px]"
                : photo.span === "wide"
                  ? "sm:col-span-2 lg:col-span-1 min-h-[260px]"
                  : "min-h-[260px]";

            return (
              <motion.button
                key={photo.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                onClick={() => setSelectedIndex(index)}
                className={`group relative overflow-hidden rounded-sm border border-border bg-espresso text-left focus:outline-none focus:ring-2 focus:ring-gold/60 ${layoutClass}`}
                aria-label={`Open gallery image: ${photo.title}`}
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                />

                {/* Top Right Expand Cue */}
                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 bg-obsidian/60 text-cream opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4 text-gold" />
                </span>

                {/* Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                    {photo.category}
                  </span>
                  <h3 className="mt-1 font-serif text-xl text-cream transition-transform duration-300 group-hover:translate-x-0.5">
                    {photo.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 max-w-md text-xs text-sand/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {photo.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-xl sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-espresso text-cream transition-colors hover:border-gold hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(
                  (selectedIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-espresso/80 text-cream transition-colors hover:border-gold hover:text-gold sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length);
              }}
              aria-label="Next image"
              className="absolute right-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-espresso/80 text-cream transition-colors hover:border-gold hover:text-gold sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={selectedPhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-gold/25 bg-espresso shadow-card"
            >
              <div className="relative max-h-[70vh] w-full overflow-hidden bg-obsidian">
                <img
                  src={selectedPhoto.imageUrl}
                  alt={selectedPhoto.title}
                  className="mx-auto max-h-[70vh] w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-4 border-t border-border p-6 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                    {selectedPhoto.category} · {selectedIndex + 1} / {GALLERY_PHOTOS.length}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl text-cream">
                    {selectedPhoto.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{selectedPhoto.caption}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2 sm:hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-surface text-cream"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-surface text-cream"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
