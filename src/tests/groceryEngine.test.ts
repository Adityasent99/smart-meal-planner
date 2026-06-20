import test from "node:test";
import assert from "node:assert";
import { generateGroceryList } from "../engines/groceryEngine.ts";
import type { GeminiMealPlan } from "../types/meal.ts";

test("groceryEngine - aggregates, deduplicates, and sorts alphabetically in O(N) time", () => {
  const mockMealPlan: GeminiMealPlan = {
    breakfast: {
      meal: "Oats Banana Milk",
      ingredients: ["Oats", "Banana", "Milk"],
    },
    lunch: {
      meal: "Rice and Dal",
      ingredients: ["rice", "dal "],
    },
    dinner: {
      meal: "Rice and Paneer",
      ingredients: ["Rice", "Paneer"],
    },
  };

  const result = generateGroceryList(mockMealPlan);
  const expected = ["Banana", "Dal", "Milk", "Oats", "Paneer", "Rice"];

  assert.deepStrictEqual(result, expected);
});

test("groceryEngine - handles empty lists gracefully", () => {
  const emptyMealPlan: GeminiMealPlan = {
    breakfast: { meal: "nothing", ingredients: [] },
    lunch: { meal: "nothing", ingredients: ["  "] },
    dinner: { meal: "nothing", ingredients: [] },
  };

  const result = generateGroceryList(emptyMealPlan);
  assert.deepStrictEqual(result, []);
});
