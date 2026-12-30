import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RESTAURANT_CONTACT, RESTAURANT_IMAGES } from '../data/restaurantData';
import { ResilientImage } from './WoodEmblems';

interface SpecialOffersSectionProps {
  promoApplied: boolean;
  onClaimOffer: () => void;
}

export function SpecialOffersSection({
  promoApplied,
  onClaimOffer,
}: SpecialOffersSectionProps) {
  return (
    <section id="offers" className="py-16 lg:py-24 bg-[#080807]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="reveal-up gold-frame bg-[#0F0C09] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left editorial offer */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <p className="text-[12px] font-medium tracking-[0.26em] uppercase text-[#C9A15B]">
              Exclusive Moments. Special Tastes.
            </p>
            <h2
              className="font-display font-semibold text-[#DFBD7C] mt-3 leading-[1.02] tracking-[0.02em]"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.7rem)', textWrap: 'balance' }}
            >
              20% Off Your First Order
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#F1E8D8]/78 max-w-md">
              Experience our signature wood-fired courses at home or table-side. Apply code{' '}
              <span className="text-[#FFFFFF] font-semibold tracking-[0.08em]">
                {RESTAURANT_CONTACT.promoCode}
              </span>{' '}
              at checkout in your cart drawer.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onClaimOffer}
                className="btn-gold-primary inline-flex items-center gap-2.5 px-7 py-3.5 text-[12px] font-bold tracking-[0.15em] uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD7C]"
              >
                <span>{promoApplied ? 'Offer Active — Order Now' : 'Order Now'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-[12px] tracking-[0.12em] uppercase text-[#F1E8D8]/55">
                {promoApplied ? '20% discount active in cart' : 'Demo promo · No minimum'}
              </span>
            </div>
          </div>

          {/* Right cinematic dish photo */}
          <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[360px] overflow-hidden bg-[#120F0C]">
            <ResilientImage
              src={RESTAURANT_IMAGES.asianWok}
              alt="Steaming Asian wok-fried beef noodles glazed in sesame chili sauce"
              fallbackTitle="Signature Offer"
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(15,12,9,0.92) 0%, rgba(15,12,9,0.3) 34%, transparent 65%)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
