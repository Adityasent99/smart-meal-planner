import type { BudgetAnalysis } from "../types/meal.ts";
import { getIngredientPrice } from "../constants/prices.ts";

/**
 * Calculates the budget feasibility of a grocery list.
 * Sums the prices of all unique ingredients in the grocery list.
 *
 * Time Complexity: O(N) where N is the number of items in the grocery list.
 */
export function calculateBudgetFeasibility(
  groceryList: string[],
  userBudget: number
): BudgetAnalysis {
  let totalCost = 0;

  for (const item of groceryList) {
    totalCost += getIngredientPrice(item);
  }

  const remainingBudget = userBudget - totalCost;
  const withinBudget = totalCost <= userBudget;

  return {
    totalCost,
    budget: userBudget,
    remainingBudget,
    withinBudget,
  };
}
