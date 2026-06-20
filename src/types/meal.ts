export type DietType = "Vegetarian" | "Vegan" | "Non-Vegetarian" | "Eggetarian";
export type DayType = "Workday" | "Study Day" | "Workout Day" | "Weekend" | "Busy Day";

export interface MealPlanInput {
  diet: DietType;
  budget: number;
  cookingTime: number;
  dayType: DayType;
  allergies: string[];
}

export interface MealDetail {
  meal: string;
  ingredients: string[];
}

export interface GeminiMealPlan {
  breakfast: MealDetail;
  lunch: MealDetail;
  dinner: MealDetail;
}

export interface BudgetAnalysis {
  totalCost: number;
  budget: number;
  remainingBudget: number;
  withinBudget: boolean;
}

export interface SubstitutionResult {
  ingredient: string;
  substitutes: string[];
}

export interface TaskStep {
  stepNumber: number;
  action: string;
}

export interface MealTodo {
  mealName: string;
  tasks: TaskStep[];
}

export interface CookingTodoPlan {
  breakfast: MealTodo;
  lunch: MealTodo;
  dinner: MealTodo;
}

export interface FinalMealPlanResponse {
  input: MealPlanInput;
  meals: GeminiMealPlan;
  groceryList: string[];
  budgetAnalysis: BudgetAnalysis;
  substitutions: SubstitutionResult[];
  todoPlan: CookingTodoPlan;
}

export interface ErrorResponse {
  error: string;
}
