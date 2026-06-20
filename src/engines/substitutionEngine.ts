import { SUBSTITUTIONS_DB } from "../constants/substitutions.ts";
import type { SubstitutionOption } from "../constants/substitutions.ts";
import type { DietType, SubstitutionResult } from "../types/meal.ts";

/**
 * Checks if a substitution option is suitable for the user's diet.
 */
function isDietSafe(subDiet: SubstitutionOption["diet"], userDiet: DietType): boolean {
  if (userDiet === "Vegan") {
    return subDiet === "Vegan";
  }
  if (userDiet === "Vegetarian") {
    return subDiet === "Vegan" || subDiet === "Vegetarian";
  }
  if (userDiet === "Eggetarian") {
    return subDiet === "Vegan" || subDiet === "Vegetarian" || subDiet === "Eggetarian";
  }
  // Non-Vegetarian can eat anything
  return true;
}

/**
 * Checks if a substitution option contains any of the user's allergies.
 */
function isAllergenSafe(option: SubstitutionOption, allergies: string[]): boolean {
  if (allergies.length === 0) return true;

  const nameLower = option.name.toLowerCase();
  
  for (const allergy of allergies) {
    const cleanAllergy = allergy.trim().toLowerCase();
    if (!cleanAllergy) continue;

    // 1. Check if the allergen is explicitly listed in the option's metadata
    if (option.allergens.some(a => a.toLowerCase().includes(cleanAllergy) || cleanAllergy.includes(a.toLowerCase()))) {
      return false;
    }

    // 2. Check if the substitute's name contains the allergy word (e.g. "soy milk" contains "soy")
    if (nameLower.includes(cleanAllergy)) {
      return false;
    }
  }

  return true;
}

/**
 * Generates substitutions for all ingredients in the grocery list.
 * Respects the user's diet constraints and allergy profile.
 */
export function generateSubstitutions(
  groceryList: string[],
  diet: DietType,
  allergies: string[]
): SubstitutionResult[] {
  const results: SubstitutionResult[] = [];

  for (const ingredient of groceryList) {
    const cleanIng = ingredient.toLowerCase().trim();
    
    // Find matching substitution keys. Support plural/singular matches.
    let options: SubstitutionOption[] = [];
    if (SUBSTITUTIONS_DB[cleanIng] !== undefined) {
      options = SUBSTITUTIONS_DB[cleanIng];
    } else if (cleanIng.endsWith("s")) {
      const singular = cleanIng.slice(0, -1);
      if (SUBSTITUTIONS_DB[singular] !== undefined) {
        options = SUBSTITUTIONS_DB[singular];
      }
    } else {
      const plural = cleanIng + "s";
      if (SUBSTITUTIONS_DB[plural] !== undefined) {
        options = SUBSTITUTIONS_DB[plural];
      }
    }

    if (options.length === 0) {
      // Look for a substring match in the DB keys (e.g., "whole milk" matches key "milk")
      for (const key of Object.keys(SUBSTITUTIONS_DB)) {
        if (cleanIng.includes(key)) {
          options = SUBSTITUTIONS_DB[key];
          break;
        }
      }
    }

    if (options.length > 0) {
      // Filter substitutions based on diet and allergies
      const safeSubs = options
        .filter(opt => isDietSafe(opt.diet, diet))
        .filter(opt => isAllergenSafe(opt, allergies))
        .map(opt => opt.name);

      if (safeSubs.length > 0) {
        // Capitalize ingredient name for final output
        const formattedIngredient = ingredient.charAt(0).toUpperCase() + ingredient.slice(1);
        const formattedSubs = safeSubs.map(s => s.charAt(0).toUpperCase() + s.slice(1));
        
        results.push({
          ingredient: formattedIngredient,
          substitutes: formattedSubs,
        });
      }
    }
  }

  return results;
}
