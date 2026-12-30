import React from 'react';
import { Flame, Globe, Leaf, Sparkles } from 'lucide-react';
import { RESTAURANT_IMAGES } from '../data/restaurantData';
import { ResilientImage, SectionDivider } from './WoodEmblems';

const SPECIALTIES = [
  {
    title: 'Open-Fire Craft',
    description: 'White oak embers imparting deep aroma and precise caramelization.',
    icon: Flame,
  },
  {
    title: 'Global Kitchen',
    description: 'European classics, American grill mastery, and Pan-Asian finesse.',
    icon: Globe,
  },
  {
    title: 'Finest Produce',
    description: 'Seasonal harvests, dry-aged prime cuts, and line-caught seafood.',
    icon: Leaf,
  },
  {
    title: 'Refined Service',
    description: 'Unhurried hospitality framed by smoked walnut and candlelight.',
    icon: Sparkles,
  },
];

export function BrandExperienceSection() {
  return (
    <section id="experience" className="relative bg-wood-ambient py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Reference-inspired 4-column Specialties emblem strip */}
        <div className="reveal-up mb-20 lg:mb-24">
          <div className="text-center mb-10">
            <SectionDivider label="Our Specialties" />
            <p className="mt-3 text-[13px] tracking-[0.18em] uppercase text-[#F1E8D8]/65">
              Handcrafted. Flavorful. Unforgettable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {SPECIALTIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="stagger-item text-center px-5 py-6 flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-full border border-[#C9A15B]/55 bg-[#15110D] flex items-center justify-center mb-5 shadow-[0_0_24px_-8px_rgba(201,161,91,0.3)]">
                    <Icon className="w-7 h-7 text-[#DFBD7C]" strokeWidth={1.4} />
                  </div>
                  <h3 className="font-display text-[22px] font-semibold text-[#F1E8D8] tracking-[0.04em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#F1E8D8]/70 max-w-[230px]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Philosophy split: THE ART OF GREAT TASTE */}
        <div className="gold-frame bg-wood-panel p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 reveal-left">
              <div className="relative overflow-hidden aspect-[16/11] bg-[#12100E]">
                <ResilientImage
                  src={RESTAURANT_IMAGES.interior}
                  alt="Chefs preparing dishes over the glowing open wood-fire hearth inside WOOD FOOD"
                  fallbackTitle="The Open Hearth"
                  className="parallax-media w-full h-[112%] -mt-[6%] object-cover object-[74%_48%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080807]/65 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[12px] tracking-[0.14em] uppercase text-[#F1E8D8]/85">
                  <span>Open Wood Hearth</span>
                  <span className="text-[#DFBD7C]">Smoked Oak Kitchen</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 reveal-right">
              <p className="text-[12px] font-medium tracking-[0.22em] uppercase text-[#C9A15B] mb-3">
                Our Philosophy
              </p>
              <h2
                className="font-display font-semibold text-[#FFFFFF] leading-[1.06] tracking-[0.02em]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
              >
                The Art of Great Taste
              </h2>
              <div className="w-16 h-px bg-[#C9A15B] my-6" />
              <p className="text-[16px] sm:text-[17px] leading-[1.78] text-[#F1E8D8]/85 max-w-xl">
                At Wood Food, we believe that great food is more than just ingredients. It&apos;s
                passion, creativity and unforgettable moments brought together on every plate.
              </p>
              <p className="mt-4 text-[15px] leading-[1.72] text-[#F1E8D8]/68 max-w-xl">
                Our open hearth unites three culinary traditions — classic European sauces, bold
                American prime cuts, and delicate Asian aromatics — plated with modern discipline.
              </p>

              <div className="mt-8 pt-6 border-t border-[#C9A15B]/20 flex flex-wrap gap-8 text-[#F1E8D8]">
                <div>
                  <p className="font-display text-3xl text-[#DFBD7C] tabular-nums leading-none">
                    850°F
                  </p>
                  <p className="text-[12px] tracking-[0.12em] uppercase text-[#F1E8D8]/60 mt-1.5">
                    Oak Hearth Sear
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl text-[#DFBD7C] tabular-nums leading-none">
                    28 Days
                  </p>
                  <p className="text-[12px] tracking-[0.12em] uppercase text-[#F1E8D8]/60 mt-1.5">
                    Dry-Aged Prime Beef
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl text-[#DFBD7C] tabular-nums leading-none">
                    3 Worlds
                  </p>
                  <p className="text-[12px] tracking-[0.12em] uppercase text-[#F1E8D8]/60 mt-1.5">
                    European · American · Asian
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
