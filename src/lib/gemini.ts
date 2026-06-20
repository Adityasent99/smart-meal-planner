import type { MealPlanInput, GeminiMealPlan } from "../types/meal.ts";
import { geminiResponseSchema } from "./validation.ts";

/**
 * Calls the Gemini API to get breakfast, lunch, and dinner recommendations.
 * Uses native fetch to remain lightweight and avoid SDK dependencies.
 * Passes the exact JSON Schema to the API to guarantee schema matching.
 */
export async function getMealPlanFromGemini(input: MealPlanInput): Promise<GeminiMealPlan> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }

  // Construct a safe prompt using validated fields only (prevents prompt injection)
  const prompt = `
Generate a meal plan for a single day based on these exact constraints:
- Diet: ${input.diet}
- Day Type context: ${input.dayType}
- Maximum cooking time constraint: ${input.cookingTime} minutes total across all meals.
- Avoid these allergens strictly: ${input.allergies.length > 0 ? input.allergies.join(", ") : "None"}.

Additional Guidelines:
- If day type is "Workout Day", provide higher-protein meals and recovery foods.
- If day type is "Busy Day", provide minimal-preparation meals (fewer ingredients, faster prep).
- If day type is "Study Day", provide simple energy-sustaining foods.
- If day type is "Weekend", provide slightly more elaborate meals.
- The ingredients should be simple, real foods (e.g., "milk", "oats", "chicken", "paneer", "vegetables", "rice", "dal"). Avoid overly specific brands or processed items.
`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const requestBody = {
    contents: [
      {
        parts: [
          {
            text: prompt,
          },
        ],
      },
    ],
    systemInstruction: {
      parts: [
        {
          text: "You are a professional nutritionist. Return a meal plan strictly in JSON format matching the schema.",
        },
      ],
    },
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          breakfast: {
            type: "OBJECT",
            properties: {
              meal: { type: "STRING", description: "Name of the breakfast meal" },
              ingredients: {
                type: "ARRAY",
                items: { type: "STRING" },
                description: "List of raw, simple ingredients required for this meal",
              },
            },
            required: ["meal", "ingredients"],
          },
          lunch: {
            type: "OBJECT",
            properties: {
              meal: { type: "STRING", description: "Name of the lunch meal" },
              ingredients: {
                type: "ARRAY",
                items: { type: "STRING" },
                description: "List of raw, simple ingredients required for this meal",
              },
            },
            required: ["meal", "ingredients"],
          },
          dinner: {
            type: "OBJECT",
            properties: {
              meal: { type: "STRING", description: "Name of the dinner meal" },
              ingredients: {
                type: "ARRAY",
                items: { type: "STRING" },
                description: "List of raw, simple ingredients required for this meal",
              },
            },
            required: ["meal", "ingredients"],
          },
        },
        required: ["breakfast", "lunch", "dinner"],
      },
    },
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    
    // Extract JSON string from Gemini's candidate output structure
    const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidateText) {
      throw new Error("Empty response received from Gemini model.");
    }

    // Parse response
    const jsonParsed = JSON.parse(candidateText.trim());

    // Validate structure using Zod
    const validatedResult = geminiResponseSchema.safeParse(jsonParsed);
    if (!validatedResult.success) {
      console.error("Gemini response schema mismatch:", validatedResult.error.format());
      throw new Error("Invalid response format received from meal generator.");
    }

    return validatedResult.data;
  } catch (error: unknown) {
    console.error("Error communicating with Gemini:", error);
    // Wrap error in a user-friendly message
    const message = error instanceof Error ? error.message : "Failed to generate meal plan due to server communication issues.";
    throw new Error(message);
  }
}
