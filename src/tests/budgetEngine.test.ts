import test from "node:test";
import assert from "node:assert";
import { calculateBudgetFeasibility } from "../engines/budgetEngine.ts";

test("budgetEngine - calculates cost correctly and returns withinBudget true when cost <= budget", () => {
  // rice (60) + dal (120) + milk (30) = 210
  const groceryList = ["rice", "dal", "milk"];
  const userBudget = 250;

  const result = calculateBudgetFeasibility(groceryList, userBudget);

  assert.strictEqual(result.totalCost, 210);
  assert.strictEqual(result.budget, 250);
  assert.strictEqual(result.remainingBudget, 40);
  assert.strictEqual(result.withinBudget, true);
});

test("budgetEngine - returns withinBudget false when cost exceeds budget", () => {
  // rice (60) + paneer (90) + oats (50) = 200
  const groceryList = ["rice", "paneer", "oats"];
  const userBudget = 150;

  const result = calculateBudgetFeasibility(groceryList, userBudget);

  assert.strictEqual(result.totalCost, 200);
  assert.strictEqual(result.budget, 150);
  assert.strictEqual(result.remainingBudget, -50);
  assert.strictEqual(result.withinBudget, false);
});

test("budgetEngine - utilizes default fallback price for unlisted ingredients", () => {
  // oats (50) + "unknown mystery spice" (35 fallback) = 85
  const groceryList = ["oats", "unknown mystery spice"];
  const userBudget = 100;

  const result = calculateBudgetFeasibility(groceryList, userBudget);

  assert.strictEqual(result.totalCost, 85);
  assert.strictEqual(result.withinBudget, true);
});
