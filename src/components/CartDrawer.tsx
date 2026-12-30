import React, { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import type { CartItem } from '../utils/cartLogic';
import {
  calculateCartTotals,
  formatCurrency,
  isValidPromoCode,
  PROMO_CODE_KEY,
} from '../utils/cartLogic';
import { ChefPlateVisual, ResilientImage } from './WoodEmblems';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  promoApplied: boolean;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onApplyPromo: (applied: boolean) => void;
}

export function CartDrawer({
  open,
  items,
  promoApplied,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onApplyPromo,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const totals = calculateCartTotals(items, promoApplied);

  const handlePromoSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (isValidPromoCode(promoInput)) {
      onApplyPromo(true);
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError(`Invalid code. Use ${PROMO_CODE_KEY} for 20% off.`);
    }
  };

  const handleDemoCheckout = () => {
    setOrderPlaced(true);
    window.setTimeout(() => {
      onClearCart();
    }, 300);
  };

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      data-testid="cart-drawer"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#080807]/78 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Panel */}
      <aside className="relative w-full max-w-[440px] h-full bg-[#0C0B09] border-l border-[#C9A15B]/35 flex flex-col shadow-[-24px_0_60px_rgba(0,0,0,0.85)]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#C9A15B]/25 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#DFBD7C]" strokeWidth={1.6} />
            <h2 className="font-display text-2xl font-semibold text-[#FFFFFF] leading-none">
              Your Order
            </h2>
            <span className="text-[12px] text-[#C9A15B] tabular-nums">
              ({totals.itemCount})
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart drawer"
            className="w-9 h-9 border border-[#C9A15B]/35 text-[#F1E8D8] hover:border-[#DFBD7C] hover:text-[#DFBD7C] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderPlaced ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-16 h-16 rounded-full border border-[#DFBD7C] bg-[#C9A15B]/15 flex items-center justify-center mb-5">
                <CheckCircle2 className="w-8 h-8 text-[#DFBD7C]" strokeWidth={1.6} />
              </div>
              <h3 className="font-display text-3xl text-[#FFFFFF]">Demo Order Received</h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#F1E8D8]/70 max-w-xs">
                Thank you for exploring WOOD FOOD. Ordering currently operates in demo mode with no
                payment processed.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-8 btn-gold-primary px-7 py-3 text-[11.5px] font-bold tracking-[0.15em] uppercase cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full border border-[#C9A15B]/30 flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#C9A15B]/70" strokeWidth={1.4} />
              </div>
              <h3 className="font-display text-2xl text-[#FFFFFF]">Your cart is empty</h3>
              <p className="mt-2 text-[14px] text-[#F1E8D8]/60 max-w-xs">
                Explore our wood-fired signature dishes and full culinary menu to begin your order.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 btn-gold-outline px-6 py-2.5 text-[11.5px] font-semibold tracking-[0.14em] uppercase cursor-pointer"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3.5 bg-[#12100D] border border-[#C9A15B]/20"
                >
                  <div className="w-20 h-20 shrink-0 overflow-hidden bg-[#171411] border border-[#C9A15B]/15">
                    {item.image ? (
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ChefPlateVisual title={item.category} subtitle="Dish" compact />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display text-[19px] font-semibold text-[#FFFFFF] leading-tight truncate">
                          {item.name}
                        </h3>
                        <p className="text-[11px] uppercase tracking-[0.12em] text-[#C9A15B]/80 mt-0.5">
                          {item.category}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="text-[#F1E8D8]/45 hover:text-[#F09A7B] transition-colors cursor-pointer p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#C9A15B]/35 bg-[#0A0908]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#F1E8D8] hover:text-[#DFBD7C] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span
                          data-testid={`cart-qty-${item.id}`}
                          className="w-8 text-center text-[13px] font-semibold text-[#FFFFFF] tabular-nums"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#F1E8D8] hover:text-[#DFBD7C] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="font-display text-xl font-semibold text-[#DFBD7C] tabular-nums">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Totals & Promo */}
        {items.length > 0 && !orderPlaced && (
          <div className="border-t border-[#C9A15B]/25 bg-[#0F0D0A] px-6 py-5 space-y-4">
            {/* Promo code input */}
            {promoApplied ? (
              <div className="flex items-center justify-between px-3.5 py-2.5 border border-[#C9A15B]/45 bg-[#C9A15B]/10 text-[12.5px]">
                <span className="inline-flex items-center gap-2 text-[#DFBD7C] font-medium">
                  <Tag className="w-3.5 h-3.5" />
                  <span>{PROMO_CODE_KEY} (20% Off) applied</span>
                </span>
                <button
                  type="button"
                  onClick={() => onApplyPromo(false)}
                  className="text-[11px] uppercase tracking-[0.12em] text-[#F1E8D8]/70 hover:text-[#FFFFFF] cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handlePromoSubmit} className="space-y-1.5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError('');
                    }}
                    placeholder={`Promo code (${PROMO_CODE_KEY})`}
                    aria-label="Promo code"
                    className="flex-1 bg-[#080807] border border-[#C9A15B]/30 px-3 py-2 text-[13px] text-[#FFFFFF] placeholder:text-[#F1E8D8]/35 focus:outline-none focus:border-[#DFBD7C]"
                  />
                  <button
                    type="submit"
                    className="btn-gold-outline px-4 py-2 text-[11px] font-bold tracking-[0.12em] uppercase cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-[12px] text-[#F09A7B]">{promoError}</p>}
              </form>
            )}

            {/* Totals */}
            <div className="space-y-1.5 text-[14px]">
              <div className="flex justify-between text-[#F1E8D8]/72">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatCurrency(totals.subtotal)}</span>
              </div>
              {totals.discountAmount > 0 && (
                <div className="flex justify-between text-[#DFBD7C]">
                  <span>First-Order Discount (20%)</span>
                  <span className="tabular-nums">-{formatCurrency(totals.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between pt-2.5 border-t border-[#C9A15B]/20 text-[#FFFFFF] font-semibold">
                <span className="text-[15px]">Total</span>
                <span
                  data-testid="cart-total"
                  className="font-display text-2xl text-[#DFBD7C] tabular-nums leading-none"
                >
                  {formatCurrency(totals.total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDemoCheckout}
              className="w-full btn-gold-primary py-3.5 text-[12px] font-bold tracking-[0.16em] uppercase cursor-pointer"
            >
              Place Demo Order
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
