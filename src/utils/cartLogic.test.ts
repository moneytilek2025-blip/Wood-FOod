import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addItemToCart,
  calculateCartTotals,
  formatCurrency,
  isValidPromoCode,
  parseStoredCart,
  removeItemFromCart,
  updateCartItemQuantity,
} from './cartLogic';

const steak = {
  id: 'sig-beef-steak',
  name: 'Premium Beef Steak',
  price: 48,
  category: 'Main Courses',
};

const pasta = {
  id: 'sig-creamy-pasta',
  name: 'Italian Creamy Pasta',
  price: 29,
  category: 'Pasta',
};

test('addItemToCart adds new dishes and increments existing quantity', () => {
  let cart = addItemToCart([], steak);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addItemToCart(cart, steak);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  cart = addItemToCart(cart, pasta);
  assert.equal(cart.length, 2);
});

test('updateCartItemQuantity adjusts quantity and removes at zero', () => {
  let cart = addItemToCart([], steak);
  cart = updateCartItemQuantity(cart, steak.id, 2);
  assert.equal(cart[0].quantity, 3);

  cart = updateCartItemQuantity(cart, steak.id, -3);
  assert.equal(cart.length, 0);
});

test('removeItemFromCart deletes only matching dish', () => {
  let cart = addItemToCart([], steak);
  cart = addItemToCart(cart, pasta);
  cart = removeItemFromCart(cart, steak.id);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].id, pasta.id);
});

test('calculateCartTotals computes subtotal, 20% WOOD20 discount, and final total', () => {
  let cart = addItemToCart([], steak); // 48
  cart = addItemToCart(cart, pasta); // +29 = 77

  const withoutPromo = calculateCartTotals(cart, false);
  assert.equal(withoutPromo.itemCount, 2);
  assert.equal(withoutPromo.subtotal, 77);
  assert.equal(withoutPromo.discountAmount, 0);
  assert.equal(withoutPromo.total, 77);

  const withPromo = calculateCartTotals(cart, true);
  assert.equal(withPromo.discountRate, 0.2);
  assert.equal(withPromo.discountAmount, 15.4);
  assert.equal(withPromo.total, 61.6);
  assert.equal(formatCurrency(withPromo.total), '$61.60');
});

test('promo validation and safe localStorage parsing', () => {
  assert.equal(isValidPromoCode('wood20'), true);
  assert.equal(isValidPromoCode(' WOOD20 '), true);
  assert.equal(isValidPromoCode('SAVE10'), false);

  assert.deepEqual(parseStoredCart(null), []);
  assert.deepEqual(parseStoredCart('not-json'), []);
  assert.deepEqual(
    parseStoredCart(
      JSON.stringify([
        { ...steak, quantity: 2 },
        { id: 'bad', name: 'Broken', price: -5, quantity: 1, category: 'X' },
      ]),
    ),
    [{ ...steak, quantity: 2 }],
  );
});
