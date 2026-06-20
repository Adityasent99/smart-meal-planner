import type { GeminiMealPlan } from "../types/meal.ts";

/**
 * Deterministically processes and consolidates the grocery list.
 * - Extracts ingredients from all three meals
 * - Trims and normalizes case
 * - Removes duplicates (case-insensitive)
 * - Capitalizes the first letter of each item
 * - Sorts the result alphabetically
 * - Time Complexity: O(N) where N is total number of ingredients
 */
export function generateGroceryList(mealPlan: GeminiMealPlan): string[] {
  const uniqueIngredients = new Set<string>();

  const addIngredients = (ingredients: string[]) => {
    for (const raw of ingredients) {
      const clean = raw.trim().toLowerCase();
      if (clean) {
        uniqueIngredients.add(clean);
      }
    }
  };

  addIngredients(mealPlan.breakfast.ingredients);
  addIngredients(mealPlan.lunch.ingredients);
  addIngredients(mealPlan.dinner.ingredients);

  return Array.from(uniqueIngredients)
    .map(ing => {
      // Capitalize first letter for user-friendly display
      return ing.charAt(0).toUpperCase() + ing.slice(1);
    })
    .sort((a, b) => a.localeCompare(b));
}
