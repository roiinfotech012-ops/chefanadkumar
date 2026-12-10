export interface RecipeItem {
  id: string;
  slug: string;
  name: string;
  image: string;
  category: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: string;
  description: string;
  longDescription?: string;
  ingredients: string[];
  instructions: string[];
  chefNotes: string;
  published: boolean;
}

export interface RecipesPageData {
  comingSoonMode: boolean;
  comingSoonTitle: string;
  eyebrow: string;
  titleFirst: string;
  titleHighlight: string;
  subheading: string;
  recipes: RecipeItem[];
}

export function slugifyRecipeName(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 72) || `recipe-${Date.now()}`
  );
}

export const DEFAULT_RECIPES_DATA: RecipesPageData = {
  comingSoonMode: false,
  comingSoonTitle: "COMING SOON",
  eyebrow: "Culinary Creations",
  titleFirst: "Signature",
  titleHighlight: "Recipes",
  subheading:
    "Explore handcrafted dishes, techniques, and plating inspirations curated by Executive Chef Anand Kumar.",
  recipes: [],
};
