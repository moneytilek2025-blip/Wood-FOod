import React, { useMemo, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import type { DishItem, MenuCategory } from '../data/restaurantData';
import { FULL_MENU_DISHES, MENU_CATEGORIES } from '../data/restaurantData';
import { formatCurrency } from '../utils/cartLogic';
import { countDishesByCategory, filterDishesByCategory } from '../utils/menuFilter';
import { ChefPlateVisual, ResilientImage, SectionDivider } from './WoodEmblems';

interface FullMenuSectionProps {
  onAddToCart: (dish: DishItem) => void;
}

export function FullMenuSection({ onAddToCart }: FullMenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All Dishes');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredDishes = useMemo(
    () => filterDishesByCategory(FULL_MENU_DISHES, activeCategory),
    [activeCategory],
  );

  const handleAdd = (dish: DishItem) => {
    onAddToCart(dish);
    setJustAddedId(dish.id);
    window.setTimeout(() => {
      setJustAddedId((current) => (current === dish.id ? null : current));
    }, 1100);
  };

  return (
    <section id="menu" className="relative bg-wood-ambient py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 reveal-up">
          <SectionDivider label="Culinary Collection" />
          <h2
            className="font-display font-semibold text-[#FFFFFF] mt-5 leading-[1.06]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
          >
            The Full Menu
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#F1E8D8]/70">
            Explore seasonal wood-fired mains, handmade Italian pasta, gourmet burgers, Asian
            selections, patisserie desserts, and botanical pairings.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-12"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count = countDishesByCategory(FULL_MENU_DISHES, category);

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-[12px] font-medium tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A15B] ${
                  isActive
                    ? 'bg-[#C9A15B] text-[#080807] border-[#DFBD7C] font-semibold'
                    : 'bg-[#12100E]/80 text-[#F1E8D8]/80 border-[#C9A15B]/25 hover:border-[#C9A15B]/70 hover:text-[#FFFFFF]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-1.5 text-[11px] tabular-nums ${
                    isActive ? 'text-[#080807]/75' : 'text-[#C9A15B]/80'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Menu Grid */}
        <div
          key={activeCategory}
          data-testid="full-menu-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6"
        >
          {filteredDishes.map((dish, idx) => {
            const isAdded = justAddedId === dish.id;

            return (
              <article
                key={dish.id}
                style={{ animationDelay: `${Math.min(idx * 45, 280)}ms` }}
                className="animate-menu-item group flex flex-col sm:flex-row gap-5 p-4 sm:p-5 bg-[#0E0C0A]/92 border border-[#C9A15B]/22 hover:border-[#C9A15B]/60 transition-colors duration-250"
              >
                {/* Dish image or minimal gold-crested culinary plate */}
                <div className="relative w-full sm:w-36 h-44 sm:h-36 shrink-0 overflow-hidden bg-[#14110D] border border-[#C9A15B]/15">
                  {dish.image ? (
                    <ResilientImage
                      src={dish.image}
                      alt={dish.name}
                      fallbackTitle={dish.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                      style={{ objectPosition: dish.imagePosition || '50% 50%' }}
                    />
                  ) : (
                    <ChefPlateVisual title={dish.category} subtitle={dish.cuisine} compact />
                  )}
                </div>

                {/* Dish details */}
                <div className="flex flex-col flex-1 min-w-0 justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-[22px] font-semibold text-[#FFFFFF] leading-snug group-hover:text-[#DFBD7C] transition-colors">
                        {dish.name}
                      </h3>
                      <span className="font-display text-[22px] font-semibold text-[#DFBD7C] tabular-nums shrink-0 leading-snug">
                        {formatCurrency(dish.price)}
                      </span>
                    </div>

                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#C9A15B]/80 mt-1">
                      {dish.category} · {dish.cuisine}
                      {dish.dietary ? ` · ${dish.dietary}` : ''}
                    </p>

                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#F1E8D8]/72">
                      {dish.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#C9A15B]/14 flex items-center justify-between gap-4">
                    <span className="text-[11.5px] text-[#F1E8D8]/50">
                      {dish.prepTime ? `Est. ${dish.prepTime}` : 'Prepared to order'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAdd(dish)}
                      aria-label={`Add ${dish.name} to cart from menu`}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD7C] ${
                        isAdded
                          ? 'bg-[#C9A15B] text-[#080807] border border-[#DFBD7C]'
                          : 'border border-[#C9A15B]/50 text-[#F1E8D8] hover:bg-[#C9A15B]/15 hover:border-[#DFBD7C]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                          <span>Added</span>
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
    </section>
  );
}
