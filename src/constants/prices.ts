/**
 * Local database of ingredient prices.
 * All prices are represented in a unified currency unit (e.g., standard price units).
 */
export const INGREDIENT_PRICES: Record<string, number> = {
  // Grains & Pantry Staples
  rice: 60,
  dal: 120,
  milk: 30,
  banana: 10,
  oats: 50,
  paneer: 90,
  vegetables: 40,
  tofu: 80,
  egg: 15,
  eggs: 15,
  chicken: 250,
  beef: 350,
  fish: 300,
  salmon: 400,
  spinach: 20,
  tomato: 15,
  onion: 15,
  garlic: 10,
  ginger: 10,
  bread: 40,
  yogurt: 25,
  curd: 20,
  cheese: 80,
  beans: 50,
  chickpeas: 60,
  lentils: 70,
  potato: 20,
  carrot: 30,
  broccoli: 70,
  "bell pepper": 50,
  oil: 40,
  "olive oil": 60,
  butter: 50,
  pasta: 60,
  quinoa: 150,
  "soy milk": 45,
  "almond milk": 65,
  "coconut milk": 50,
  almond: 120,
  almonds: 120,
  peanuts: 40,
  peanut: 40,
  "soy sauce": 30,
  honey: 100,
  sugar: 20,
  salt: 5,
  pepper: 15,
  avocado: 80,
  berries: 100,
  apple: 25,
  flour: 30,
  mushrooms: 80,
  mushroom: 80,
  turkey: 280,
  pork: 260,
  shrimp: 320,
};

// Fallback price for ingredients not specifically in our list
export const DEFAULT_FALLBACK_PRICE = 35;

/**
 * Normalizes an ingredient name and retrieves its price.
 * Falls back to DEFAULT_FALLBACK_PRICE if the ingredient is not found.
 */
export function getIngredientPrice(ingredient: string): number {
  const clean = ingredient.trim().toLowerCase();

  // 1. Direct match
  if (INGREDIENT_PRICES[clean] !== undefined) {
    return INGREDIENT_PRICES[clean];
  }

  // 2. Singular/plural normalization (simple check)
  if (clean.endsWith("s")) {
    const singular = clean.slice(0, -1);
    if (INGREDIENT_PRICES[singular] !== undefined) {
      return INGREDIENT_PRICES[singular];
    }
  } else {
    const plural = clean + "s";
    if (INGREDIENT_PRICES[plural] !== undefined) {
      return INGREDIENT_PRICES[plural];
    }
  }

  // 3. Substring match (e.g. "organic brown rice" -> matches "rice")
  for (const key of Object.keys(INGREDIENT_PRICES)) {
    if (clean.includes(key)) {
      return INGREDIENT_PRICES[key];
    }
  }

  return DEFAULT_FALLBACK_PRICE;
}
