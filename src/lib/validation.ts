import { z } from "zod";

// Input validation schema for the client request
export const mealPlanInputSchema = z.object({
  diet: z.enum(["Vegetarian", "Vegan", "Non-Vegetarian", "Eggetarian"], {
    message: "Diet must be Vegetarian, Vegan, Non-Vegetarian, or Eggetarian.",
  }),
  budget: z.number({
    message: "Budget must be a number.",
  })
  .min(1, "Budget must be at least 1.")
  .max(10000, "Budget cannot exceed 10,000."),
  
  cookingTime: z.number({
    message: "Cooking time must be a number.",
  })
  .min(5, "Cooking time must be at least 5 minutes.")
  .max(360, "Cooking time cannot exceed 360 minutes."),
  
  dayType: z.enum(["Workday", "Study Day", "Workout Day", "Weekend", "Busy Day"], {
    message: "Invalid Day Type selection.",
  }),
  
  allergies: z.array(
    z.string()
      .min(1, "Allergy name cannot be empty.")
      .max(50, "Allergy name is too long.")
      // Simple regex to allow only letters, spaces, and hyphens (prevent injection)
      .refine(val => /^[a-zA-Z\s-]+$/.test(val), {
        message: "Allergies must contain only letters, spaces, or hyphens.",
      })
      .transform(val => val.trim().toLowerCase())
  ).default([]),
});

// Zod schema for validating the structural output from Gemini
export const mealDetailSchema = z.object({
  meal: z.string().min(1, "Meal description cannot be empty."),
  ingredients: z.array(z.string().min(1, "Ingredient cannot be empty."))
    .min(1, "Each meal must have at least one ingredient."),
});

export const geminiResponseSchema = z.object({
  breakfast: mealDetailSchema,
  lunch: mealDetailSchema,
  dinner: mealDetailSchema,
});
