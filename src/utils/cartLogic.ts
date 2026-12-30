export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  category: string;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  total: number;
}

export const CART_STORAGE_KEY = 'wood-food-cart-v1';
export const PROMO_CODE_KEY = 'WOOD20';
export const FIRST_ORDER_DISCOUNT_RATE = 0.2;

export function addItemToCart(
  items: CartItem[],
  dish: Omit<CartItem, 'quantity'>,
): CartItem[] {
  const existing = items.find((item) => item.id === dish.id);
  if (existing) {
    return items.map((item) =>
      item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item,
    );
  }
  return [...items, { ...dish, quantity: 1 }];
}

export function updateCartItemQuantity(
  items: CartItem[],
  id: string,
  delta: number,
): CartItem[] {
  return items
    .map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + delta } : item,
    )
    .filter((item) => item.quantity > 0);
}

export function removeItemFromCart(items: CartItem[], id: string): CartItem[] {
  return items.filter((item) => item.id !== id);
}

export function calculateCartTotals(
  items: CartItem[],
  promoApplied: boolean,
): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const rawSubtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const subtotal = roundCurrency(rawSubtotal);
  const discountRate = promoApplied && subtotal > 0 ? FIRST_ORDER_DISCOUNT_RATE : 0;
  const discountAmount = roundCurrency(subtotal * discountRate);
  const total = roundCurrency(Math.max(0, subtotal - discountAmount));

  return {
    itemCount,
    subtotal,
    discountRate,
    discountAmount,
    total,
  };
}

export function isValidPromoCode(code: string): boolean {
  return code.trim().toUpperCase() === PROMO_CODE_KEY;
}

export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatCurrency(value: number): string {
  return `$${roundCurrency(value).toFixed(2)}`;
}

export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartItem);
  } catch {
    return [];
  }
}

function isValidCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    candidate.price >= 0 &&
    typeof candidate.quantity === 'number' &&
    Number.isInteger(candidate.quantity) &&
    candidate.quantity > 0 &&
    typeof candidate.category === 'string'
  );
}
