import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BrandExperienceSection } from './components/BrandExperienceSection';
import { SignatureDishesSection } from './components/SignatureDishesSection';
import { FullMenuSection } from './components/FullMenuSection';
import { CinematicSection } from './components/CinematicSection';
import { SpecialOffersSection } from './components/SpecialOffersSection';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ReservationSection } from './components/ReservationSection';
import { ContactSection } from './components/ContactSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import type { DishItem } from './data/restaurantData';
import type { CartItem } from './utils/cartLogic';
import {
  addItemToCart,
  calculateCartTotals,
  CART_STORAGE_KEY,
  parseStoredCart,
  PROMO_CODE_KEY,
  removeItemFromCart,
  updateCartItemQuantity,
} from './utils/cartLogic';
import { useRestaurantAnimations } from './hooks/useRestaurantAnimations';

const PROMO_STORAGE_KEY = 'wood-food-promo-v1';

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      return parseStoredCart(window.localStorage.getItem(CART_STORAGE_KEY));
    } catch {
      return [];
    }
  });

  const [promoApplied, setPromoApplied] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(PROMO_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useRestaurantAnimations(rootRef);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROMO_STORAGE_KEY, promoApplied ? 'true' : 'false');
    } catch {
      // Ignore storage quota errors
    }
  }, [promoApplied]);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (dish: DishItem) => {
    setCartItems((prev) =>
      addItemToCart(prev, {
        id: dish.id,
        name: dish.name,
        price: dish.price,
        image: dish.image,
        category: dish.category,
      }),
    );
    setCartBounce(false);
    window.requestAnimationFrame(() => {
      setCartBounce(true);
      window.setTimeout(() => setCartBounce(false), 450);
    });
    showToast(`Added "${dish.name}" to your order`);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) => updateCartItemQuantity(prev, id, delta));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => removeItemFromCart(prev, id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleClaimOffer = () => {
    setPromoApplied(true);
    showToast(`Code ${PROMO_CODE_KEY} applied — 20% off your order`);
    handleNavigate('menu');
  };

  const totals = calculateCartTotals(cartItems, promoApplied);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#080807] text-[#F1E8D8] overflow-x-clip">
      <Header
        cartCount={totals.itemCount}
        cartBounce={cartBounce}
        onOpenCart={() => setCartOpen(true)}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection
          onExploreMenu={() => handleNavigate('menu')}
          onBookTable={() => handleNavigate('reservation')}
        />
        <BrandExperienceSection />
        <SignatureDishesSection onAddToCart={handleAddToCart} />
        <FullMenuSection onAddToCart={handleAddToCart} />
        <CinematicSection />
        <SpecialOffersSection promoApplied={promoApplied} onClaimOffer={handleClaimOffer} />
        <AboutSection />
        <GallerySection />
        <ReviewsSection />
        <ReservationSection />
        <ContactSection />
      </main>

      <Footer onNavigate={handleNavigate} />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        promoApplied={promoApplied}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onApplyPromo={setPromoApplied}
      />

      {/* Subtle transient feedback toast */}
      <div
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-[80] transition-all duration-300 ${
          toastMessage
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {toastMessage && (
          <div className="flex items-center gap-2.5 bg-[#0F0C09]/95 backdrop-blur-md border border-[#C9A15B]/60 px-4 py-3 shadow-[0_14px_38px_rgba(0,0,0,0.85)]">
            <Check className="w-4 h-4 text-[#DFBD7C] shrink-0" />
            <span className="text-[13px] text-[#FFFFFF]">{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}
