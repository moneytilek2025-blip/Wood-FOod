import React from 'react';
import { RESTAURANT_IMAGES } from '../data/restaurantData';
import { ResilientImage } from './WoodEmblems';

export function CinematicSection() {
  return (
    <section className="relative h-[62vh] min-h-[440px] max-h-[680px] overflow-hidden bg-[#080807] flex items-center justify-center">
      <div className="gold-hairline absolute top-0 inset-x-0 z-20" />

      <div className="absolute inset-0 overflow-hidden">
        <ResilientImage
          src={RESTAURANT_IMAGES.creamyPasta}
          alt="Warm spotlight over handmade Italian black truffle tagliatelle at WOOD FOOD"
          fallbackTitle="Culinary Craft"
          className="cinematic-zoom w-full h-[120%] -mt-[10%] object-cover object-center will-change-transform"
        />
      </div>

      {/* Deep theatrical scrim */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 75% at 50% 50%, rgba(8,8,7,0.48) 0%, rgba(8,8,7,0.84) 100%)',
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto reveal-up">
        <p className="text-[12px] font-medium tracking-[0.3em] uppercase text-[#DFBD7C] mb-4">
          Crafted Without Compromise
        </p>
        <h2
          className="font-display font-semibold text-[#FFFFFF] leading-[1.02] tracking-[0.04em]"
          style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.4rem)', textWrap: 'balance' }}
        >
          Quality You Can Taste.
        </h2>
        <div className="w-20 h-px bg-[#C9A15B] mx-auto my-6" />
        <p className="font-display italic text-[22px] sm:text-[26px] text-[#F1E8D8]/92 leading-snug">
          Every ingredient matters. Every detail makes a difference.
        </p>
      </div>

      <div className="gold-hairline absolute bottom-0 inset-x-0 z-20" />
    </section>
  );
}
