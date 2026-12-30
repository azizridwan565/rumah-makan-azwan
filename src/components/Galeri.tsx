import React, { useState, useEffect, useCallback } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/menu';

export const Galeri: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activePhoto: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  return (
    <section
      id="galeri"
      className="py-20 sm:py-24 lg:py-28 bg-obsidian-ground border-t border-outline-variant/40"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="uppercase tracking-[0.22em] text-[11px] font-sans font-semibold text-copper-accent mb-2.5">
            GALERI FOTO
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-cream-ink mb-3.5">
            Kehangatan Sajian &amp; Suasana
          </h2>
          <p className="font-sans text-xs sm:text-sm text-cream-muted leading-relaxed">
            Potret hidangan hangat dari dapur kami serta ruang bersantap yang
            nyaman untuk keluarga dan kolega. Klik foto untuk memperbesar.
          </p>
        </div>

        {/* Responsive Gallery Grid (2 columns mobile, 3 columns desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-outline-variant/75 hover:border-copper-accent/70 bg-espresso-card cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-accent shadow-md text-left"
              aria-label={`Perbesar foto ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Subtle Hover Overlay */}
              <div className="absolute inset-0 bg-obsidian-ground/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-copper-accent text-obsidian-ground mb-2.5 shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                  <ZoomIn className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="font-serif text-sm sm:text-base font-medium text-cream-ink line-clamp-1">
                  {item.title}
                </p>
                <p className="font-sans text-[11px] text-copper-accent uppercase tracking-wider mt-0.5">
                  {item.category}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Enlarge Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto ${activePhoto.title}`}
          className="fixed inset-0 z-50 bg-obsidian-ground/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={handleClose}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-espresso-card border border-outline hover:border-copper-accent text-cream-ink hover:text-copper-accent transition-colors cursor-pointer"
            aria-label="Tutup pratinjau foto"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Main Lightbox Frame */}
          <div
            className="relative w-full max-w-4xl bg-espresso-card border border-outline-variant rounded-xl overflow-hidden shadow-2xl animate-modal-reveal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-obsidian-ground aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden flex items-center justify-center">
              <img
                src={activePhoto.image}
                alt={activePhoto.alt}
                className="w-full h-full object-cover"
              />

              {/* Previous / Next Controls */}
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-obsidian-ground/80 hover:bg-copper-accent text-cream-ink hover:text-obsidian-ground border border-outline transition-colors cursor-pointer"
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-obsidian-ground/80 hover:bg-copper-accent text-cream-ink hover:text-obsidian-ground border border-outline transition-colors cursor-pointer"
                aria-label="Foto berikutnya"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Caption Footer */}
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-outline-variant/70">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] font-sans font-semibold text-copper-accent mb-1">
                  {activePhoto.category}
                </p>
                <h3 className="font-serif text-lg sm:text-xl font-medium text-cream-ink">
                  {activePhoto.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-cream-muted mt-1">
                  {activePhoto.caption}
                </p>
              </div>
              <span className="font-sans text-xs font-medium text-cream-muted bg-obsidian-ground px-3 py-1.5 rounded-md border border-outline-variant shrink-0 self-start sm:self-center">
                {selectedIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
