import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { ResilientImage, SectionDivider } from './WoodEmblems';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % GALLERY_ITEMS.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="relative bg-[#080807] py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal-up">
          <SectionDivider label="Visual Journal" />
          <h2
            className="font-display font-semibold text-[#FFFFFF] mt-5 leading-[1.06]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
          >
            Gallery
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#F1E8D8]/70">
            Inside our smoked-walnut dining hall, open oak hearth, and evening table service.
            Select any photograph to view fullscreen.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[210px] lg:auto-rows-[230px] gap-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View gallery photo: ${item.title}`}
              className={`${item.spanClass} reveal-up group relative overflow-hidden border border-[#C9A15B]/25 hover:border-[#DFBD7C]/80 bg-[#120F0C] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD7C]`}
            >
              <ResilientImage
                src={item.image}
                alt={item.title}
                fallbackTitle={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                style={{ objectPosition: item.objectPosition }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080807]/88 via-[#080807]/15 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-300" />
              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10.5px] tracking-[0.2em] uppercase text-[#DFBD7C]">
                    {item.subtitle}
                  </p>
                  <h3 className="font-display text-[20px] font-semibold text-[#FFFFFF] leading-tight mt-0.5">
                    {item.title}
                  </h3>
                </div>
                <span className="w-8 h-8 border border-[#C9A15B]/55 bg-[#080807]/60 flex items-center justify-center text-[#DFBD7C] opacity-0 group-hover:opacity-100 transition-opacity duration-250 shrink-0">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery viewer: ${activeItem.title}`}
          data-testid="gallery-lightbox"
          className="fixed inset-0 z-[100] bg-[#080807]/96 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery viewer"
            className="absolute top-5 right-5 z-20 w-11 h-11 border border-[#C9A15B]/55 bg-[#12100E] text-[#F1E8D8] hover:text-[#DFBD7C] hover:border-[#DFBD7C] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
            }}
            aria-label="Previous gallery photo"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 border border-[#C9A15B]/55 bg-[#12100E]/90 text-[#F1E8D8] hover:text-[#DFBD7C] hover:border-[#DFBD7C] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length);
            }}
            aria-label="Next gallery photo"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 border border-[#C9A15B]/55 bg-[#12100E]/90 text-[#F1E8D8] hover:text-[#DFBD7C] hover:border-[#DFBD7C] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-5xl w-full gold-frame bg-[#0D0B09] p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080807]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.title}
                fallbackTitle={activeItem.title}
                className="w-full h-full object-cover"
                style={{ objectPosition: activeItem.objectPosition }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 px-2 pt-4 pb-1">
              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9A15B]">
                  {activeItem.subtitle}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#FFFFFF] mt-0.5">
                  {activeItem.title}
                </h3>
              </div>
              <p className="text-[13px] tracking-[0.14em] text-[#F1E8D8]/65 tabular-nums">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
