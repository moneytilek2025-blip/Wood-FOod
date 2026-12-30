import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { RESTAURANT_IMAGES } from '../data/restaurantData';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
}

export function HeroSection({ onExploreMenu, onBookTable }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMove = (event: MouseEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = (event.clientX - rect.width / 2) / rect.width;
      const ny = (event.clientY - rect.height / 2) / rect.height;
      setMouseOffset({ x: nx * -16, y: ny * -10 });
    };

    const el = sectionRef.current;
    el?.addEventListener('mousemove', handleMove, { passive: true });
    return () => el?.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden bg-[#080807] pt-24 pb-16"
    >
      {/* Background photographic canvas with subtle parallax + mouse depth */}
      <div
        className="absolute inset-0 hero-parallax-bg will-change-transform"
        style={{
          transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0) scale(1.06)`,
          transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <img
          src={RESTAURANT_IMAGES.heroSteak}
          alt="Seared prime tomahawk steak glazed with garlic butter and charred rosemary on smoked oak"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[72%_48%] sm:object-[68%_50%] opacity-90 hero-dish-entrance"
        />
      </div>

      {/* Subtle warm steam wisps rising softly above the hot steak */}
      <div
        className="hidden sm:block absolute right-[20%] lg:right-[26%] top-[16%] w-48 h-60 pointer-events-none"
        aria-hidden="true"
      >
        <div className="steam-wisp w-24 h-28 left-4 bottom-0" />
        <div className="steam-wisp steam-wisp-delay-1 w-28 h-32 left-16 bottom-6" />
        <div className="steam-wisp steam-wisp-delay-2 w-20 h-24 left-8 bottom-12" />
      </div>

      {/* Measured contrast scrim preserving readability on left & depth at top/bottom */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(8,8,7,0.96) 0%, rgba(8,8,7,0.84) 36%, rgba(8,8,7,0.34) 68%, rgba(8,8,7,0.22) 100%)',
        }}
      />
      {/* Extra mobile readability scrim so gold display serif pops cleanly over steak */}
      <div
        className="absolute inset-0 sm:hidden pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,8,7,0.84) 0%, rgba(8,8,7,0.68) 52%, rgba(8,8,7,0.78) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,8,7,0.52) 0%, transparent 24%, transparent 72%, #080807 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1320px] mx-auto w-full px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="hero-fade-in text-[12px] font-medium tracking-[0.26em] uppercase text-[#C9A15B] mb-5">
            More Than Food. It&apos;s an Experience.
          </p>

          <h1
            className="font-display font-semibold text-[#FFFFFF] leading-[0.98] tracking-[0.02em]"
            style={{
              fontSize: 'clamp(2.85rem, 6.2vw, 5.25rem)',
              textWrap: 'balance',
            }}
          >
            <span className="inline-block overflow-hidden align-bottom mr-3">
              <span className="hero-word inline-block">WOOD</span>
            </span>
            <span className="inline-block overflow-hidden align-bottom text-[#DFBD7C]">
              <span className="hero-word inline-block">FOOD</span>
            </span>
          </h1>

          <p
            className="hero-fade-delay-1 font-display italic text-[#DFBD7C] mt-4 leading-[1.15]"
            style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.5rem)' }}
          >
            A taste beyond expectations.
          </p>

          <p className="hero-fade-delay-2 mt-6 text-[16px] sm:text-[17px] leading-[1.7] text-[#F1E8D8]/85 max-w-lg">
            Discover a world of flavors, where every dish tells a story and every moment becomes
            unforgettable.
          </p>

          <div className="hero-fade-delay-3 mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 max-w-xs sm:max-w-none">
            <button
              type="button"
              onClick={onExploreMenu}
              className="btn-gold-primary inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[12px] font-bold tracking-[0.14em] uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD7C]"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onBookTable}
              className="btn-gold-outline inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A15B]"
            >
              <span>Book a Table</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom architectural gold border + subtle scroll prompt */}
      <button
        type="button"
        onClick={() => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        }}
        aria-label="Scroll to brand philosophy"
        className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 text-[#C9A15B]/75 hover:text-[#DFBD7C] transition-colors cursor-pointer"
      >
        <span className="text-[10px] tracking-[0.26em] uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      <div className="gold-hairline absolute bottom-0 inset-x-0" />
    </section>
  );
}
