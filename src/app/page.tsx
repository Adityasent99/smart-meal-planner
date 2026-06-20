"use client";

import React, { useState } from "react";
import MealForm from "../components/MealForm.tsx";
import Results from "../components/Results.tsx";
import type { MealPlanInput, FinalMealPlanResponse } from "../types/meal.ts";

export default function Home() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<FinalMealPlanResponse | null>(null);

  const handleGenerate = async (input: MealPlanInput) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Server responded with status ${response.status}`);
      }

      setResult(data);
    } catch (err: unknown) {
      console.error("Meal planner form error:", err);
      const message = err instanceof Error ? err.message : "Failed to generate meal plan. Please try again.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-emerald-500/20 selection:text-emerald-400">
      
      {/* Header */}
      <header className="max-w-xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent mb-3.5">
          SmartMeal Planner
        </h1>
        <p className="text-slate-400 text-sm md:text-base leading-relaxed">
          AI meal ideas paired with 100% deterministic local grocery aggregation, pricing analysis, and cooking checklists.
        </p>
      </header>

      {/* Main Workflow Container */}
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Input Form Section */}
        <section aria-label="Planner Configuration Form">
          <MealForm onSubmit={handleGenerate} isLoading={isLoading} />
        </section>

        {/* Global Page Status Alerts */}
        {error && (
          <div 
            className="max-w-xl mx-auto p-4 bg-red-500/10 border border-red-500/20 text-red-200 rounded-xl text-sm flex items-start gap-2.5 shadow-lg animate-fadeIn" 
            role="alert"
          >
            <span className="text-base mt-0.5">⚠️</span>
            <div>
              <span className="font-semibold">Planning Request Failed:</span> {error}
            </div>
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="max-w-xl mx-auto space-y-4 py-8 animate-pulse text-center">
            <div className="h-4 bg-slate-900 rounded w-3/4 mx-auto"></div>
            <div className="h-4 bg-slate-900 rounded w-1/2 mx-auto"></div>
            <div className="h-4 bg-slate-900 rounded w-2/3 mx-auto"></div>
          </div>
        )}

        {/* Results Section */}
        {result && !isLoading && (
          <section id="results" aria-label="Planner Results Dashboard">
            <Results data={result} />
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-900 pt-8 text-center max-w-xl mx-auto text-[10px] text-slate-600 leading-relaxed">
        <p className="font-medium mb-1">SmartMeal Planner Engine v1.0.0 (Production Quality)</p>
        <p>
          Utilizes exactly one Gemini API text generation call. Local aggregation, pricing calculations, 
          allergen substitutions, and checklist compilation are programmatically run client-side and server-side.
        </p>
      </footer>
    </main>
  );
}
