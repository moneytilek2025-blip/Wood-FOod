import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import type { DishItem } from '../data/restaurantData';
import { SIGNATURE_DISHES } from '../data/restaurantData';
import { formatCurrency } from '../utils/cartLogic';
import { ChefPlateVisual, ResilientImage, SectionDivider } from './WoodEmblems';

interface SignatureDishesSectionProps {
  onAddToCart: (dish: DishItem) => void;
}

export function SignatureDishesSection({ onAddToCart }: SignatureDishesSectionProps) {
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const handleAdd = (dish: DishItem) => {
    onAddToCart(dish);
    setJustAddedId(dish.id);
    window.setTimeout(() => {
      setJustAddedId((current) => (current === dish.id ? null : current));
    }, 1100);
  };

  return (
    <section className="relative py-16 lg:py-24 bg-[#080807]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Reference-inspired outer notched gold showcase frame */}
        <div className="gold-frame bg-wood-panel px-5 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
          <div className="text-center max-w-2xl mx-auto mb-12 reveal-up">
            <SectionDivider label="Menu Highlights" />
            <h2
              className="font-display font-semibold text-[#FFFFFF] mt-5 leading-[1.06] tracking-[0.04em]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
            >
              Our Signature Dishes
            </h2>
            <p className="mt-3 text-[14px] tracking-[0.16em] uppercase text-[#C9A15B]/85">
              Crafted with passion. Served with elegance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {SIGNATURE_DISHES.map((dish, index) => {
              const isAdded = justAddedId === dish.id;
              const directionClass =
                index % 3 === 0 ? 'reveal-left' : index % 3 === 1 ? 'reveal-up' : 'reveal-right';

              return (
                <article
                  key={dish.id}
                  className={`${directionClass} group gold-frame gold-frame-interactive bg-[#0C0B09] flex flex-col overflow-hidden`}
                >
                  {/* Visual plate container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#120F0C]">
                    {dish.image ? (
                      <ResilientImage
                        src={dish.image}
                        alt={dish.name}
                        fallbackTitle={dish.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                        style={{ objectPosition: dish.imagePosition || '50% 50%' }}
                      />
                    ) : (
                      <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                        <ChefPlateVisual
                          title={dish.cuisine}
                          subtitle={dish.signatureTag || 'Chef Reserve'}
                        />
                      </div>
                    )}

                    {/* Subtle dark gradient framing */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B09] via-transparent to-[#080807]/25 pointer-events-none" />

                    {/* Hover tasting note overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out bg-gradient-to-t from-[#080807]/95 via-[#080807]/82 to-transparent pointer-events-none">
                      <p className="text-[12.5px] leading-[1.5] text-[#F1E8D8]/90">
                        {dish.detailNote}
                      </p>
                    </div>
                  </div>

                  {/* Card body with consistent baseline alignment */}
                  <div className="p-6 flex flex-col flex-1 text-center">
                    <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#C9A15B]/80">
                      {dish.cuisine}
                      {dish.prepTime ? ` · ${dish.prepTime}` : ''}
                    </p>

                    <h3 className="font-display text-[25px] font-semibold text-[#FFFFFF] mt-2 leading-tight group-hover:text-[#DFBD7C] transition-colors">
                      {dish.name}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#F1E8D8]/70 flex-1">
                      {dish.shortDescription}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#C9A15B]/18 flex flex-col items-center gap-3.5">
                      <p className="font-display text-[28px] font-semibold text-[#DFBD7C] tabular-nums leading-none transition-transform duration-300 group-hover:scale-105">
                        {formatCurrency(dish.price)}
                      </p>

                      <button
                        type="button"
                        onClick={() => handleAdd(dish)}
                        aria-label={`Add ${dish.name} to cart`}
                        className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 text-[11px] font-bold tracking-[0.16em] uppercase cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD7C] ${
                          isAdded
                            ? 'bg-[#C9A15B] text-[#080807] border border-[#DFBD7C]'
                            : 'btn-gold-outline'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                            <span>Added to Cart</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
