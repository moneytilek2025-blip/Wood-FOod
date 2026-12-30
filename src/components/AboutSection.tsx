import React from 'react';
import { Award, ChefHat, Flame, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_IMAGES } from '../data/restaurantData';
import { ResilientImage, SectionDivider } from './WoodEmblems';

const STATS = [
  { icon: UtensilsCrossed, value: '45+', label: 'Crafted Dishes' },
  { icon: ChefHat, value: '3 Worlds', label: 'Global Cuisines' },
  { icon: Flame, value: '100%', label: 'Wood-Fired Kitchen' },
  { icon: Award, value: '12 Yrs', label: 'Culinary Craft' },
];

export function AboutSection() {
  return (
    <section id="about" className="relative bg-wood-ambient py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Narrative copy */}
          <div className="lg:col-span-5 reveal-left">
            <p className="text-[12px] font-medium tracking-[0.26em] uppercase text-[#C9A15B] mb-3">
              About Us
            </p>
            <h2
              className="font-display font-semibold text-[#FFFFFF] leading-[1.04]"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', textWrap: 'balance' }}
            >
              Our Story
            </h2>
            <div className="w-16 h-px bg-[#C9A15B] my-6" />
            <p className="text-[16px] leading-[1.78] text-[#F1E8D8]/85">
              WOOD FOOD began with a simple conviction: great hospitality unites warmth, fire, and
              precision. Built around a custom white-oak hearth, our dining room brings together
              disciplined European saucier technique, bold American steakhouse cuts, and vibrant
              Asian aromatics.
            </p>
            <p className="mt-4 text-[15px] leading-[1.72] text-[#F1E8D8]/68">
              Every plank of smoked walnut, every brass pendant lamp, and every matte ceramic plate
              was chosen to slow the evening down — letting honest ingredients take center stage.
            </p>
          </div>

          {/* 3-photo asymmetric editorial collage */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5 items-stretch reveal-right">
            <div className="col-span-2 aspect-[16/9] overflow-hidden border border-[#C9A15B]/30 bg-[#120F0C]">
              <ResilientImage
                src={RESTAURANT_IMAGES.interior}
                alt="WOOD FOOD moody dark walnut restaurant interior with candlelit tables and brass lights"
                fallbackTitle="Dining Interior"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-104"
              />
            </div>

            <div className="aspect-[4/3] overflow-hidden border border-[#C9A15B]/30 bg-[#120F0C]">
              <ResilientImage
                src={RESTAURANT_IMAGES.heroSteak}
                alt="Rosemary and garlic butter steak preparation on charred oak board"
                fallbackTitle="Hearth Preparation"
                className="w-full h-full object-cover object-[78%_68%] transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="aspect-[4/3] overflow-hidden border border-[#C9A15B]/30 bg-[#120F0C]">
              <ResilientImage
                src={RESTAURANT_IMAGES.sushiPlatter}
                alt="Finished omakase sushi plated on dark honed basalt stone"
                fallbackTitle="Finished Plating"
                className="w-full h-full object-cover object-[50%_58%] transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Reference-inspired notched gold stats strip ("WHY CHOOSE WOOD FOOD?") */}
        <div className="mt-16 lg:mt-20 gold-frame bg-wood-panel px-6 py-9 sm:px-10 reveal-up">
          <div className="text-center mb-8">
            <SectionDivider label="Why Choose Wood Food" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-center justify-center gap-4">
                  <div className="w-13 h-13 rounded-full border border-[#C9A15B]/50 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-[#DFBD7C]" strokeWidth={1.4} />
                  </div>
                  <div>
                    <p className="font-display text-[28px] sm:text-[32px] font-semibold text-[#FFFFFF] tabular-nums leading-none">
                      {stat.value}
                    </p>
                    <p className="text-[12px] tracking-[0.1em] text-[#F1E8D8]/68 mt-1">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
