import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/restaurantData';
import { SectionDivider } from './WoodEmblems';

export function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SAMPLE_REVIEWS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((idx) => (idx - 1 + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length);
  };

  const handleNext = () => {
    setActiveIndex((idx) => (idx + 1) % SAMPLE_REVIEWS.length);
  };

  return (
    <section className="relative bg-wood-ambient py-20 lg:py-24">
      <div className="max-w-[960px] mx-auto px-5 sm:px-8">
        <div className="text-center mb-10 reveal-up">
          <SectionDivider label="Illustrative Examples" />
          <h2
            className="font-display font-semibold text-[#FFFFFF] mt-5 leading-[1.06]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
          >
            What Our Guests Say
          </h2>
          <p className="mt-2.5 text-[13px] text-[#F1E8D8]/60">
            Example testimonials shown for preview purposes only — not verified customer reviews.
          </p>
        </div>

        <div className="gold-frame bg-wood-panel px-7 py-10 sm:px-14 sm:py-12 relative reveal-up">
          <Quote
            className="w-10 h-10 text-[#C9A15B]/25 absolute top-6 left-6 sm:top-8 sm:left-8"
            aria-hidden="true"
          />

          <div
            key={active.id}
            className="animate-menu-item text-center max-w-2xl mx-auto relative z-10"
          >
            {/* Star rating */}
            <div
              className="flex items-center justify-center gap-1 mb-6"
              aria-label={`Rated ${active.rating} out of 5 stars`}
            >
              {Array.from({ length: active.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-4 h-4 fill-[#DFBD7C] text-[#DFBD7C]"
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="font-display italic text-[22px] sm:text-[26px] leading-[1.45] text-[#F1E8D8]">
              &ldquo;{active.quote}&rdquo;
            </blockquote>

            <div className="mt-7">
              <p className="text-[15px] font-semibold tracking-[0.08em] text-[#FFFFFF]">
                {active.name}
              </p>
              <p className="text-[12px] tracking-[0.14em] uppercase text-[#C9A15B]/80 mt-1">
                {active.role} · {active.dishOrdered}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-9 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="w-9 h-9 border border-[#C9A15B]/45 text-[#F1E8D8] hover:border-[#DFBD7C] hover:text-[#DFBD7C] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Review pagination">
              {SAMPLE_REVIEWS.map((review, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={review.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Show review ${idx + 1} by ${review.name}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isSelected ? 'w-7 bg-[#DFBD7C]' : 'w-2 bg-[#C9A15B]/35 hover:bg-[#C9A15B]/70'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="w-9 h-9 border border-[#C9A15B]/45 text-[#F1E8D8] hover:border-[#DFBD7C] hover:text-[#DFBD7C] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
