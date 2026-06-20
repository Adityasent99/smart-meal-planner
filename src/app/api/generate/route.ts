import { NextResponse } from "next/server";
import { mealPlanInputSchema } from "../../../lib/validation.ts";
import { getMealPlanFromGemini } from "../../../lib/gemini.ts";
import { generateGroceryList } from "../../../engines/groceryEngine.ts";
import { calculateBudgetFeasibility } from "../../../engines/budgetEngine.ts";
import { generateSubstitutions } from "../../../engines/substitutionEngine.ts";
import { generateCookingTodoPlan } from "../../../engines/todoEngine.ts";
import type { FinalMealPlanResponse } from "../../../types/meal.ts";

// Lightweight in-memory rate limiter
const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

/**
 * Checks if the given IP exceeds the allowed request limit.
 * Cleans up expired timestamps to prevent memory leaks.
 */
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = ipRequests.get(ip) || [];

  // Filter out requests older than the sliding window
  const activeTimestamps = timestamps.filter(t => now - t < WINDOW_MS);

  if (activeTimestamps.length >= MAX_REQUESTS) {
    ipRequests.set(ip, activeTimestamps);
    return true;
  }

  activeTimestamps.push(now);
  ipRequests.set(ip, activeTimestamps);

  // Periodic cleanup of all inactive IPs if map grows too large
  if (ipRequests.size > 1000) {
    for (const [key, list] of ipRequests.entries()) {
      const filtered = list.filter(t => now - t < WINDOW_MS);
      if (filtered.length === 0) {
        ipRequests.delete(key);
      } else {
        ipRequests.set(key, filtered);
      }
    }
  }

  return false;
}

export async function POST(request: Request) {
  // 1. Rate Limiting Check
  // Extract client IP address from request headers
  const xForwardedFor = request.headers.get("x-forwarded-for");
  const xRealIp = request.headers.get("x-real-ip");
  const clientIp = (xForwardedFor ? xForwardedFor.split(",")[0] : xRealIp || "127.0.0.1").trim();

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many requests. Rate limit is 5 requests per minute." },
      { status: 429 }
    );
  }

  try {
    // 2. Parse & Validate Input Body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON format in request body." },
        { status: 400 }
      );
    }

    const validationResult = mealPlanInputSchema.safeParse(body);
    if (!validationResult.success) {
      const errorMessages = validationResult.error.issues
        .map(err => `${err.path.join(".")}: ${err.message}`)
        .join(" ");
      return NextResponse.json(
        { error: `Validation failed: ${errorMessages}` },
        { status: 400 }
      );
    }

    const validatedInput = validationResult.data;

    // 3. Make single Gemini Call to generate breakfast, lunch, dinner recommendation
    const geminiMealPlan = await getMealPlanFromGemini(validatedInput);

    // 4. Run Deterministic Local Engines
    const groceryList = generateGroceryList(geminiMealPlan);
    const budgetAnalysis = calculateBudgetFeasibility(groceryList, validatedInput.budget);
    const substitutions = generateSubstitutions(groceryList, validatedInput.diet, validatedInput.allergies);
    const todoPlan = generateCookingTodoPlan(geminiMealPlan);

    // 5. Build Combined Response
    const response: FinalMealPlanResponse = {
      input: validatedInput,
      meals: geminiMealPlan,
      groceryList,
      budgetAnalysis,
      substitutions,
      todoPlan,
    };

    return NextResponse.json(response);

  } catch (error: unknown) {
    console.error("API error in generate endpoint:", error);
    
    const err = error instanceof Error ? error : new Error("An unexpected error occurred.");
    // Provide general, safe, and actionable error messages. Avoid leaking server trace details.
    const message = err.message.includes("GEMINI_API_KEY")
      ? "API key is not configured properly on the server."
      : err.message || "An unexpected error occurred while processing your meal plan.";

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
