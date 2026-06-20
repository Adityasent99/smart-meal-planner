export interface SubstitutionOption {
  name: string;
  diet: "Vegan" | "Vegetarian" | "Eggetarian" | "Non-Vegetarian";
  allergens: string[]; // Allergens this substitute contains
}

export const SUBSTITUTIONS_DB: Record<string, SubstitutionOption[]> = {
  milk: [
    { name: "soy milk", diet: "Vegan", allergens: ["soy"] },
    { name: "almond milk", diet: "Vegan", allergens: ["nuts", "almonds"] },
    { name: "oat milk", diet: "Vegan", allergens: [] },
    { name: "coconut milk", diet: "Vegan", allergens: [] },
  ],
  paneer: [
    { name: "tofu", diet: "Vegan", allergens: ["soy"] },
  ],
  rice: [
    { name: "millets", diet: "Vegan", allergens: [] },
    { name: "quinoa", diet: "Vegan", allergens: [] },
    { name: "cauliflower rice", diet: "Vegan", allergens: [] },
  ],
  almonds: [
    { name: "peanuts", diet: "Vegan", allergens: ["peanuts", "nuts"] },
    { name: "sunflower seeds", diet: "Vegan", allergens: [] },
    { name: "pumpkin seeds", diet: "Vegan", allergens: [] },
  ],
  almond: [
    { name: "sunflower seeds", diet: "Vegan", allergens: [] },
    { name: "pumpkin seeds", diet: "Vegan", allergens: [] },
  ],
  peanut: [
    { name: "sunflower seed butter", diet: "Vegan", allergens: [] },
    { name: "almond butter", diet: "Vegan", allergens: ["nuts", "almonds"] },
  ],
  peanuts: [
    { name: "sunflower seeds", diet: "Vegan", allergens: [] },
    { name: "almonds", diet: "Vegan", allergens: ["nuts", "almonds"] },
  ],
  egg: [
    { name: "tofu", diet: "Vegan", allergens: ["soy"] },
    { name: "applesauce", diet: "Vegan", allergens: [] },
    { name: "chia seeds", diet: "Vegan", allergens: [] },
  ],
  eggs: [
    { name: "tofu", diet: "Vegan", allergens: ["soy"] },
    { name: "applesauce", diet: "Vegan", allergens: [] },
  ],
  chicken: [
    { name: "tofu", diet: "Vegan", allergens: ["soy"] },
    { name: "tempeh", diet: "Vegan", allergens: ["soy"] },
    { name: "chickpeas", diet: "Vegan", allergens: [] },
    { name: "mushrooms", diet: "Vegan", allergens: [] },
  ],
  beef: [
    { name: "mushrooms", diet: "Vegan", allergens: [] },
    { name: "lentils", diet: "Vegan", allergens: [] },
    { name: "tofu", diet: "Vegan", allergens: ["soy"] },
  ],
  butter: [
    { name: "coconut oil", diet: "Vegan", allergens: [] },
    { name: "olive oil", diet: "Vegan", allergens: [] },
  ],
  yogurt: [
    { name: "coconut yogurt", diet: "Vegan", allergens: [] },
    { name: "soy yogurt", diet: "Vegan", allergens: ["soy"] },
  ],
  curd: [
    { name: "coconut yogurt", diet: "Vegan", allergens: [] },
    { name: "soy yogurt", diet: "Vegan", allergens: ["soy"] },
  ],
  cheese: [
    { name: "vegan cheese", diet: "Vegan", allergens: [] },
    { name: "nutritional yeast", diet: "Vegan", allergens: [] },
  ],
  wheat: [
    { name: "oats", diet: "Vegan", allergens: [] },
    { name: "quinoa", diet: "Vegan", allergens: [] },
  ],
  flour: [
    { name: "oat flour", diet: "Vegan", allergens: [] },
    { name: "almond flour", diet: "Vegan", allergens: ["nuts", "almonds"] },
  ],
  shrimp: [
    { name: "tofu", diet: "Vegan", allergens: ["soy"] },
    { name: "mushrooms", diet: "Vegan", allergens: [] },
  ],
  fish: [
    { name: "tofu", diet: "Vegan", allergens: ["soy"] },
    { name: "chickpeas", diet: "Vegan", allergens: [] },
  ],
  salmon: [
    { name: "tofu", diet: "Vegan", allergens: ["soy"] },
  ],
};
