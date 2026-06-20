import test from "node:test";
import assert from "node:assert";
import { generateSubstitutions } from "../engines/substitutionEngine.ts";

test("substitutionEngine - generates substitutions correctly for matching ingredients", () => {
  const groceryList = ["paneer", "milk"];
  // Diet: Vegetarian, Allergies: none
  const result = generateSubstitutions(groceryList, "Vegetarian", []);

  // Paneer substitutes: Tofu (Vegan, soy allergen) -> should be included since no soy allergy
  // Milk substitutes: soy milk, almond milk, oat milk, coconut milk -> all should be included
  const paneerSub = result.find(r => r.ingredient === "Paneer");
  const milkSub = result.find(r => r.ingredient === "Milk");

  assert.ok(paneerSub);
  assert.deepStrictEqual(paneerSub.substitutes, ["Tofu"]);
  assert.ok(milkSub);
  assert.ok(milkSub.substitutes.includes("Soy milk"));
  assert.ok(milkSub.substitutes.includes("Almond milk"));
});

test("substitutionEngine - filters out substitutes containing allergens", () => {
  const groceryList = ["paneer", "milk"];
  // Diet: Vegetarian, Allergies: soy
  const result = generateSubstitutions(groceryList, "Vegetarian", ["soy"]);

  const paneerSub = result.find(r => r.ingredient === "Paneer");
  const milkSub = result.find(r => r.ingredient === "Milk");

  // Tofu contains soy -> Paneer should have no substitutes left (thus not present in output)
  assert.strictEqual(paneerSub, undefined);

  // Milk substitutes should exclude "soy milk" but keep others like "almond milk", "oat milk"
  assert.ok(milkSub);
  assert.strictEqual(milkSub.substitutes.includes("Soy milk"), false);
  assert.ok(milkSub.substitutes.includes("Almond milk"));
  assert.ok(milkSub.substitutes.includes("Oat milk"));
});

test("substitutionEngine - filters out substitutes violating dietary restrictions", () => {
  const groceryList = ["chicken", "milk"];
  // Diet: Vegan, Allergies: none
  const result = generateSubstitutions(groceryList, "Vegan", []);

  // Chicken substitutes: tofu, tempeh, chickpeas, mushrooms (all Vegan -> safe)
  // Milk substitutes: soy milk, almond milk, oat milk, coconut milk (all Vegan -> safe)
  const chickenSub = result.find(r => r.ingredient === "Chicken");
  assert.ok(chickenSub);
  assert.ok(chickenSub.substitutes.includes("Tofu"));
  assert.ok(chickenSub.substitutes.includes("Chickpeas"));
});
