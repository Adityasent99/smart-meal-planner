import type { GeminiMealPlan, CookingTodoPlan, MealTodo, TaskStep, MealDetail } from "../types/meal.ts";

/**
 * Normalizes an ingredient for matching
 */
function normalize(name: string): string {
  return name.trim().toLowerCase();
}

/**
 * Generates tasks for a single meal based on its name and ingredients list
 */
function generateMealTasks(mealDetail: MealDetail): MealTodo {
  const mealName = mealDetail.meal;
  const ingredients = mealDetail.ingredients;
  const tasks: TaskStep[] = [];
  let stepIndex = 1;

  const addStep = (action: string) => {
    tasks.push({
      stepNumber: stepIndex++,
      action,
    });
  };

  // Step 1: Gather
  const formattedIngs = ingredients.map(ing => ing.trim().toLowerCase()).join(", ");
  addStep(`Gather all ingredients: ${formattedIngs}.`);

  // Step 2: Prep (Wash, slice, chop, whisk)
  const preppedIngredients = new Set<string>();

  // Veggies
  const veggies = ingredients.filter(i => {
    const name = normalize(i);
    return name.includes("vegetable") || name.includes("spinach") || name.includes("tomato") || 
           name.includes("onion") || name.includes("carrot") || name.includes("broccoli") || 
           name.includes("potato") || name.includes("pepper") || name.includes("mushroom") ||
           name.includes("garlic") || name.includes("ginger") || name.includes("lettuce");
  });
  if (veggies.length > 0) {
    const veggieList = veggies.map(v => v.trim()).join(" and ");
    addStep(`Wash and chop the ${veggieList}.`);
    veggies.forEach(v => preppedIngredients.add(normalize(v)));
  }

  // Fruits
  const fruits = ingredients.filter(i => {
    const name = normalize(i);
    return name.includes("banana") || name.includes("apple") || name.includes("berry") || name.includes("berries") || name.includes("fruit") || name.includes("avocado");
  });
  if (fruits.length > 0) {
    const fruitList = fruits.map(f => f.trim()).join(" and ");
    addStep(`Slice and prepare the ${fruitList}.`);
    fruits.forEach(f => preppedIngredients.add(normalize(f)));
  }

  // Grains/Lentils (rice, dal, quinoa, oats, pasta)
  const grains = ingredients.filter(i => {
    const name = normalize(i);
    return name.includes("rice") || name.includes("dal") || name.includes("lentil") || 
           name.includes("quinoa") || name.includes("chickpea") || name.includes("bean") ||
           name.includes("pasta");
  });
  if (grains.length > 0) {
    grains.forEach(g => {
      const name = normalize(g);
      if (name.includes("rice") || name.includes("dal") || name.includes("quinoa") || name.includes("lentil")) {
        addStep(`Rinse and wash the ${g.trim()} under running water.`);
      } else {
        addStep(`Measure out the ${g.trim()}.`);
      }
      preppedIngredients.add(name);
    });
  }

  // Proteins (paneer, tofu, chicken, egg, meat)
  const proteins = ingredients.filter(i => {
    const name = normalize(i);
    return name.includes("paneer") || name.includes("tofu") || name.includes("chicken") || 
           name.includes("beef") || name.includes("fish") || name.includes("salmon") || 
           name.includes("shrimp") || name.includes("egg") || name.includes("eggs") ||
           name.includes("tempeh") || name.includes("seitan");
  });
  if (proteins.length > 0) {
    proteins.forEach(p => {
      const name = normalize(p);
      if (name.includes("egg")) {
        addStep(`Whisk the eggs in a small bowl.`);
      } else {
        addStep(`Cut the ${p.trim()} into bite-sized cubes/pieces.`);
      }
      preppedIngredients.add(name);
    });
  }

  // Liquids (milk, water, coconut milk, soy milk, almond milk)
  const liquids = ingredients.filter(i => {
    const name = normalize(i);
    return (name.includes("milk") || name.includes("water") || name.includes("broth")) && !preppedIngredients.has(name);
  });
  if (liquids.length > 0) {
    liquids.forEach(l => {
      addStep(`Measure out the ${l.trim()}.`);
      preppedIngredients.add(normalize(l));
    });
  }

  // Step 3: Cooking
  // We'll write cooking instructions based on the main ingredients and the meal name
  const proteinNames = proteins.map(p => p.trim()).join(" or ");
  const veggieNames = veggies.map(v => v.trim()).join(" and ");

  if (proteins.length > 0) {
    addStep(`Cook the ${proteinNames} in a pan with some oil or butter until fully done.`);
  }

  if (grains.length > 0) {
    const grainItem = grains[0].trim().toLowerCase();
    if (grainItem.includes("oats")) {
      addStep(`Cook oats with milk/water in a saucepan until soft.`);
    } else if (grainItem.includes("pasta")) {
      addStep(`Boil water and cook the pasta until al dente.`);
    } else {
      addStep(`Cook the ${grains.map(g => g.trim()).join("/")} in a pot or cooker.`);
    }
  }

  if (veggies.length > 0 && proteins.length === 0 && grains.length === 0) {
    addStep(`Sauté the chopped ${veggieNames} with oil/butter and seasonings.`);
  }

  // Step 4: Assemble & Serve
  addStep(`Combine all elements to assemble "${mealName}". Season with salt, pepper, or condiments, and serve warm.`);

  return {
    mealName,
    tasks,
  };
}

/**
 * Generates the complete programmatic cooking checklist
 */
export function generateCookingTodoPlan(mealPlan: GeminiMealPlan): CookingTodoPlan {
  return {
    breakfast: generateMealTasks(mealPlan.breakfast),
    lunch: generateMealTasks(mealPlan.lunch),
    dinner: generateMealTasks(mealPlan.dinner),
  };
}
