"use client";

import React, { useState } from "react";
import type { MealPlanInput, DietType, DayType } from "../types/meal.ts";

interface MealFormProps {
  onSubmit: (input: MealPlanInput) => void;
  isLoading: boolean;
}

export default function MealForm({ onSubmit, isLoading }: MealFormProps) {
  const [diet, setDiet] = useState<DietType>("Vegetarian");
  const [budget, setBudget] = useState<number>(300);
  const [cookingTime, setCookingTime] = useState<number>(30);
  const [dayType, setDayType] = useState<DayType>("Workout Day");
  const [allergiesText, setAllergiesText] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Simple parsing of comma-separated allergies
    const allergiesList = allergiesText
      .split(",")
      .map(item => item.trim())
      .filter(item => item.length > 0);

    // Basic client-side validation to align with Zod constraints
    if (isNaN(budget) || budget < 1 || budget > 10000) {
      setError("Budget must be a number between 1 and 10,000.");
      return;
    }

    if (isNaN(cookingTime) || cookingTime < 5 || cookingTime > 360) {
      setError("Cooking time must be a number between 5 and 360 minutes.");
      return;
    }

    // Validate allergies input format (only letters, spaces, hyphens)
    const allergyRegex = /^[a-zA-Z\s-]+$/;
    for (const allergy of allergiesList) {
      if (!allergyRegex.test(allergy)) {
        setError("Allergies must contain only letters, spaces, or hyphens (no special characters).");
        return;
      }
      if (allergy.length > 50) {
        setError("Each allergy entry must be under 50 characters.");
        return;
      }
    }

    onSubmit({
      diet,
      budget,
      cookingTime,
      dayType,
      allergies: allergiesList,
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl max-w-xl mx-auto">
      <h2 className="text-xl font-bold text-slate-100 mb-6 flex items-center gap-2">
        <span className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg">⚙️</span>
        Planner Preferences
      </h2>

      {error && (
        <div 
          className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-200 rounded-xl text-sm flex items-start gap-2.5 animate-fadeIn" 
          role="alert"
        >
          <span className="text-base mt-0.5">⚠️</span>
          <div>
            <span className="font-semibold">Error:</span> {error}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Diet Select */}
        <div>
          <label htmlFor="diet" className="block text-sm font-semibold text-slate-300 mb-2">
            Dietary Preference
          </label>
          <select
            id="diet"
            value={diet}
            onChange={(e) => setDiet(e.target.value as DietType)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition duration-150"
            disabled={isLoading}
          >
            <option value="Vegetarian">Vegetarian</option>
            <option value="Vegan">Vegan</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
            <option value="Eggetarian">Eggetarian</option>
          </select>
        </div>

        {/* Two Column Numeric Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Budget */}
          <div>
            <label htmlFor="budget" className="block text-sm font-semibold text-slate-300 mb-2">
              Daily Grocery Budget
            </label>
            <div className="relative">
              <input
                id="budget"
                type="number"
                min="1"
                max="10000"
                value={budget}
                onChange={(e) => setBudget(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-4 pr-10 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition duration-150"
                placeholder="e.g., 300"
                disabled={isLoading}
                required
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-500 font-medium">
                Units
              </span>
            </div>
          </div>

          {/* Cooking Time */}
          <div>
            <label htmlFor="cookingTime" className="block text-sm font-semibold text-slate-300 mb-2">
              Max Prep Time (mins)
            </label>
            <div className="relative">
              <input
                id="cookingTime"
                type="number"
                min="5"
                max="360"
                value={cookingTime}
                onChange={(e) => setCookingTime(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-4 pr-12 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition duration-150"
                placeholder="e.g., 30"
                disabled={isLoading}
                required
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-500 font-medium">
                mins
              </span>
            </div>
          </div>
        </div>

        {/* Day Type Select */}
        <div>
          <label htmlFor="dayType" className="block text-sm font-semibold text-slate-300 mb-2">
            Day Schedule Type
          </label>
          <select
            id="dayType"
            value={dayType}
            onChange={(e) => setDayType(e.target.value as DayType)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition duration-150"
            disabled={isLoading}
          >
            <option value="Workout Day">Workout Day (High Protein)</option>
            <option value="Busy Day">Busy Day (Quick & Minimal)</option>
            <option value="Study Day">Study Day (Energy Sustaining)</option>
            <option value="Weekend">Weekend (More Elaborate)</option>
            <option value="Workday">Workday (Balanced)</option>
          </select>
        </div>

        {/* Allergies Input */}
        <div>
          <label htmlFor="allergies" className="block text-sm font-semibold text-slate-300 mb-2">
            Allergies (Optional)
          </label>
          <input
            id="allergies"
            type="text"
            value={allergiesText}
            onChange={(e) => setAllergiesText(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition duration-150 placeholder-slate-600"
            placeholder="e.g., peanuts, soy, dairy"
            disabled={isLoading}
            aria-describedby="allergies-help"
          />
          <p id="allergies-help" className="mt-1.5 text-xs text-slate-500">
            Separate items with commas. We will automatically filter out ingredients and substitutes containing these.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-slate-950 font-bold py-3.5 px-6 rounded-xl transition duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10 focus:outline-none focus:ring-4 focus:ring-emerald-500/30"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-slate-950" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Generating Meal Plan...
            </>
          ) : (
            "Generate Meal Plan"
          )}
        </button>
      </form>
    </div>
  );
}
