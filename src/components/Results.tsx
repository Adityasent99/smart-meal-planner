"use client";

import React, { useState } from "react";
import type { FinalMealPlanResponse } from "../types/meal.ts";

interface ResultsProps {
  data: FinalMealPlanResponse;
}

export default function Results({ data }: ResultsProps) {
  const { meals, groceryList, budgetAnalysis, substitutions, todoPlan, input } = data;

  // Track checked state of tasks interactively
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  const toggleStep = (mealKey: string, stepNum: number) => {
    const key = `${mealKey}-${stepNum}`;
    setCompletedSteps(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const getStepId = (mealKey: string, stepNum: number) => `step-${mealKey}-${stepNum}`;

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      {/* Overview & Budget Panel */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold text-slate-100 mb-2">Your SmartMeal Plan is Ready!</h2>
          <p className="text-slate-400 text-sm">
            Customized for a <span className="font-semibold text-emerald-400">{input.dayType}</span> ({input.diet} diet). 
            {input.allergies.length > 0 && (
              <> Excluded allergens: <span className="font-semibold text-red-400">{input.allergies.join(", ")}</span>.</>
            )}
          </p>
        </div>

        {/* Budget Feasibility */}
        <div className={`p-5 rounded-xl border ${
          budgetAnalysis.withinBudget 
            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" 
            : "bg-amber-500/10 border-amber-500/20 text-amber-300"
        } flex flex-col justify-between`}>
          <div className="text-sm font-semibold mb-1 uppercase tracking-wider">
            Budget Feasibility Analysis
          </div>
          <div className="text-3xl font-extrabold mb-2">
            {budgetAnalysis.totalCost} / {budgetAnalysis.budget}
            <span className="text-xs font-normal ml-1 text-slate-400">Cost/Budget</span>
          </div>
          <div className="text-xs font-medium">
            {budgetAnalysis.withinBudget ? (
              <span className="flex items-center gap-1.5">
                🟢 Within Budget (Remaining: {budgetAnalysis.remainingBudget})
              </span>
            ) : (
              <span className="flex flex-col gap-1">
                <span>⚠️ Exceeds Budget by {Math.abs(budgetAnalysis.remainingBudget)}!</span>
                <span className="text-[10px] text-slate-400">See substitutions below to reduce costs.</span>
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns: Meal Recommendations and To-Do Cooking Checklists */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Meal Details */}
          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
            <h3 className="text-xl font-bold text-slate-100 mb-6 flex items-center gap-2">
              <span className="p-1.5 bg-indigo-500/10 text-indigo-400 rounded-lg">🍽️</span>
              Meal Recommendations
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Breakfast */}
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest block mb-2">Breakfast</span>
                  <h4 className="font-bold text-slate-100 mb-3">{meals.breakfast.meal}</h4>
                </div>
                <ul className="text-slate-400 text-xs space-y-1.5 border-t border-slate-900 pt-3 mt-3">
                  {meals.breakfast.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="text-emerald-500">•</span> {ing}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lunch */}
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest block mb-2">Lunch</span>
                  <h4 className="font-bold text-slate-100 mb-3">{meals.lunch.meal}</h4>
                </div>
                <ul className="text-slate-400 text-xs space-y-1.5 border-t border-slate-900 pt-3 mt-3">
                  {meals.lunch.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="text-emerald-500">•</span> {ing}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dinner */}
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest block mb-2">Dinner</span>
                  <h4 className="font-bold text-slate-100 mb-3">{meals.dinner.meal}</h4>
                </div>
                <ul className="text-slate-400 text-xs space-y-1.5 border-t border-slate-900 pt-3 mt-3">
                  {meals.dinner.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="text-emerald-500">•</span> {ing}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Interactive Cooking Plan */}
          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
            <h3 className="text-xl font-bold text-slate-100 mb-6 flex items-center gap-2">
              <span className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg">📋</span>
              Interactive Cooking Checklists
            </h3>

            <div className="space-y-6">
              {(["breakfast", "lunch", "dinner"] as const).map(mealKey => {
                const todo = todoPlan[mealKey];
                const displayName = mealKey.charAt(0).toUpperCase() + mealKey.slice(1);
                
                return (
                  <div key={mealKey} className="border-b border-slate-800 last:border-0 pb-6 last:pb-0">
                    <h4 className="text-slate-200 font-bold mb-3 text-sm tracking-wide uppercase flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                      {displayName}: {todo.mealName}
                    </h4>
                    
                    <ul className="space-y-3 pl-2.5">
                      {todo.tasks.map(step => {
                        const stepId = getStepId(mealKey, step.stepNumber);
                        const isChecked = !!completedSteps[stepId];

                        return (
                          <li key={step.stepNumber} className="flex items-start gap-3">
                            <input
                              id={stepId}
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleStep(mealKey, step.stepNumber)}
                              className="mt-1 h-4.5 w-4.5 rounded border-slate-800 bg-slate-950 text-emerald-500 focus:ring-emerald-500/50 cursor-pointer"
                            />
                            <label
                              htmlFor={stepId}
                              className={`text-sm cursor-pointer select-none transition duration-150 ${
                                isChecked ? "text-slate-500 line-through decoration-emerald-500/30" : "text-slate-300"
                              }`}
                            >
                              <span className="font-semibold text-slate-400 mr-1">{step.stepNumber}.</span>
                              {step.action}
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

        </div>

        {/* Right Columns: Grocery List and Substitutions */}
        <div className="space-y-8">
          
          {/* Grocery List */}
          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
            <h3 className="text-xl font-bold text-slate-100 mb-6 flex items-center gap-2">
              <span className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg">🛒</span>
              Aggregated Grocery List
            </h3>

            <div className="bg-slate-950 rounded-xl border border-slate-800 p-5">
              <ul className="space-y-2.5">
                {groceryList.map((item, i) => (
                  <li key={i} className="flex items-center justify-between text-sm text-slate-300 border-b border-slate-900 last:border-0 pb-2 last:pb-0">
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 text-[11px] text-slate-500 text-center">
                Sorted alphabetically • Deduplicated in O(N) time
              </div>
            </div>
          </section>

          {/* Safe Substitutions */}
          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
            <h3 className="text-xl font-bold text-slate-100 mb-6 flex items-center gap-2">
              <span className="p-1.5 bg-teal-500/10 text-teal-400 rounded-lg">🔄</span>
              Diet & Allergen Safe Alternatives
            </h3>

            {substitutions.length > 0 ? (
              <div className="space-y-4">
                {substitutions.map((sub, i) => (
                  <div key={i} className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1">
                      Instead of {sub.ingredient}
                    </span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {sub.substitutes.map((alt, idx) => (
                        <span key={idx} className="bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs px-2.5 py-1 rounded-full font-medium">
                          {alt}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-slate-500 text-sm text-center py-6 bg-slate-950 rounded-xl border border-slate-800">
                No substitutions required or database matches found.
              </div>
            )}
            
            <p className="mt-4 text-[10px] text-slate-500 leading-relaxed text-center">
              All suggestions are pre-filtered to strictly exclude your allergens and adhere to your selected diet plan.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
