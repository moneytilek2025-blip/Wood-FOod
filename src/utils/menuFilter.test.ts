import test from 'node:test';
import assert from 'node:assert/strict';
import { FULL_MENU_DISHES, MENU_CATEGORIES } from '../data/restaurantData';
import { countDishesByCategory, filterDishesByCategory } from './menuFilter';

test('All Dishes returns full catalog with positive prices', () => {
  const all = filterDishesByCategory(FULL_MENU_DISHES, 'All Dishes');
  assert.equal(all.length, FULL_MENU_DISHES.length);
  assert.ok(all.every((dish) => dish.price > 0));
});

test('Every menu category returns at least one matching dish', () => {
  for (const category of MENU_CATEGORIES) {
    const matches = filterDishesByCategory(FULL_MENU_DISHES, category);
    assert.ok(matches.length >= 1, `Expected dishes in category: ${category}`);
    assert.equal(countDishesByCategory(FULL_MENU_DISHES, category), matches.length);
    if (category !== 'All Dishes') {
      assert.ok(matches.every((dish) => dish.category === category));
    }
  }
});
