import type { DishItem, MenuCategory } from '../data/restaurantData';

export function filterDishesByCategory(
  dishes: DishItem[],
  category: MenuCategory,
): DishItem[] {
  if (category === 'All Dishes') {
    return dishes;
  }
  return dishes.filter((dish) => dish.category === category);
}

export function countDishesByCategory(
  dishes: DishItem[],
  category: MenuCategory,
): number {
  return filterDishesByCategory(dishes, category).length;
}
