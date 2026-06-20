import test from "node:test";
import assert from "node:assert";
import { mealPlanInputSchema, geminiResponseSchema } from "../lib/validation.ts";

test("validationSchema - accepts fully valid client input", () => {
  const validInput = {
    diet: "Vegetarian",
    budget: 300,
    cookingTime: 30,
    dayType: "Workout Day",
    allergies: ["Peanuts", "gluten-free"],
  };

  const result = mealPlanInputSchema.safeParse(validInput);
  assert.strictEqual(result.success, true);
  if (result.success) {
    // Check allergy normalization (trimmed & lowercased)
    assert.deepStrictEqual(result.data.allergies, ["peanuts", "gluten-free"]);
  }
});

test("validationSchema - rejects invalid budget", () => {
  const invalidBudgetInput = {
    diet: "Vegetarian",
    budget: 0, // too low
    cookingTime: 30,
    dayType: "Workout Day",
    allergies: [],
  };

  const result = mealPlanInputSchema.safeParse(invalidBudgetInput);
  assert.strictEqual(result.success, false);
});

test("validationSchema - rejects invalid cooking time", () => {
  const invalidTimeInput = {
    diet: "Vegetarian",
    budget: 200,
    cookingTime: 400, // too high
    dayType: "Workout Day",
    allergies: [],
  };

  const result = mealPlanInputSchema.safeParse(invalidTimeInput);
  assert.strictEqual(result.success, false);
});

test("validationSchema - rejects malicious allergy names (prompt injection shield)", () => {
  const maliciousInput = {
    diet: "Vegetarian",
    budget: 200,
    cookingTime: 30,
    dayType: "Workout Day",
    allergies: ["Peanuts; DROP TABLE Users;", "<script>alert(1)</script>"],
  };

  const result = mealPlanInputSchema.safeParse(maliciousInput);
  assert.strictEqual(result.success, false);
});

test("validationSchema - validates structured Gemini response schema", () => {
  const validGeminiResponse = {
    breakfast: {
      meal: "Oats with banana",
      ingredients: ["oats", "banana", "milk"],
    },
    lunch: {
      meal: "Rice and lentils",
      ingredients: ["rice", "lentils"],
    },
    dinner: {
      meal: "Stir fry tofu",
      ingredients: ["tofu", "broccoli", "soy sauce"],
    },
  };

  const result = geminiResponseSchema.safeParse(validGeminiResponse);
  assert.strictEqual(result.success, true);
});

test("validationSchema - rejects Gemini response if fields are missing", () => {
  const invalidResponse = {
    breakfast: {
      meal: "Oats",
      ingredients: [], // empty ingredients array is disallowed
    },
    // lunch is missing!
    dinner: {
      meal: "Tofu",
      ingredients: ["tofu"],
    },
  };

  const result = geminiResponseSchema.safeParse(invalidResponse);
  assert.strictEqual(result.success, false);
});
