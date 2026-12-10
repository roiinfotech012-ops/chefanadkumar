import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_RECIPES_DATA,
  slugifyRecipeName,
  type RecipeItem,
  type RecipesPageData,
} from "./recipes-types";
import { getSiteSetting, setSiteSetting } from "./db";

const RECIPES_CMS_PATH = path.join(process.cwd(), "content", "recipes-cms.json");
const SETTING_KEY = "recipes";

function normalizeRecipes(
  partial: Partial<RecipesPageData> | null | undefined
): RecipesPageData {
  if (!partial) return DEFAULT_RECIPES_DATA;

  const usedSlugs = new Set<string>();
  const recipes: RecipeItem[] = Array.isArray(partial.recipes)
    ? partial.recipes
        .filter((r) => r && typeof r.name === "string" && r.name.trim().length > 0)
        .map((r, idx) => {
          const baseSlug = slugifyRecipeName(r.slug || r.name);
          let slug = baseSlug;
          let counter = 2;
          while (usedSlugs.has(slug)) {
            slug = `${baseSlug}-${counter++}`;
          }
          usedSlugs.add(slug);

          return {
            id: r.id || `recipe-${idx + 1}`,
            slug,
            name: r.name.trim(),
            image: (r.image || "").trim() || "/images/home-categories/signature-dishes.jpg",
            category: (r.category || "Signature Dish").trim(),
            prepTime: (r.prepTime || "20 mins").trim(),
            cookTime: (r.cookTime || "25 mins").trim(),
            servings: (r.servings || "2 Servings").trim(),
            difficulty: (r.difficulty || "Intermediate").trim(),
            description: (r.description || "").trim(),
            longDescription: (r.longDescription || "").trim(),
            ingredients: Array.isArray(r.ingredients)
              ? r.ingredients.map((s) => String(s).trim()).filter(Boolean)
              : [],
            instructions: Array.isArray(r.instructions)
              ? r.instructions.map((s) => String(s).trim()).filter(Boolean)
              : [],
            chefNotes: (r.chefNotes || "").trim(),
            published: r.published !== false,
          };
        })
    : DEFAULT_RECIPES_DATA.recipes;

  return {
    comingSoonMode: Boolean(partial.comingSoonMode),
    comingSoonTitle: partial.comingSoonTitle || DEFAULT_RECIPES_DATA.comingSoonTitle,
    eyebrow: partial.eyebrow || DEFAULT_RECIPES_DATA.eyebrow,
    titleFirst: partial.titleFirst || DEFAULT_RECIPES_DATA.titleFirst,
    titleHighlight: partial.titleHighlight || DEFAULT_RECIPES_DATA.titleHighlight,
    subheading: partial.subheading || DEFAULT_RECIPES_DATA.subheading,
    recipes,
  };
}

function readLocalRecipesJson(): Partial<RecipesPageData> | null {
  try {
    if (!fs.existsSync(RECIPES_CMS_PATH)) return null;
    const raw = fs.readFileSync(RECIPES_CMS_PATH, "utf8");
    return JSON.parse(raw) as Partial<RecipesPageData>;
  } catch {
    return null;
  }
}

function writeLocalRecipesJson(data: RecipesPageData): boolean {
  try {
    const dir = path.dirname(RECIPES_CMS_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(RECIPES_CMS_PATH, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("[RecipesStore] Failed writing local JSON:", err);
    return false;
  }
}

export async function getRecipesData(): Promise<RecipesPageData> {
  const fromDb = await getSiteSetting<Partial<RecipesPageData>>(SETTING_KEY);
  if (fromDb) {
    return normalizeRecipes(fromDb);
  }

  const fromJson = readLocalRecipesJson();
  if (fromJson) {
    return normalizeRecipes(fromJson);
  }

  return DEFAULT_RECIPES_DATA;
}

export async function getRecipeBySlug(slug: string): Promise<RecipeItem | null> {
  const data = await getRecipesData();
  return (
    data.recipes.find(
      (r) => r.published && r.slug.toLowerCase() === slug.toLowerCase()
    ) || null
  );
}

export async function saveRecipesData(
  incoming: Partial<RecipesPageData>
): Promise<{
  data: RecipesPageData;
  dbSaved: boolean;
  fileSaved: boolean;
  dbError?: string;
}> {
  const normalized = normalizeRecipes(incoming);
  const fileSaved = writeLocalRecipesJson(normalized);
  const dbResult = await setSiteSetting<RecipesPageData>(SETTING_KEY, normalized);

  return {
    data: normalized,
    dbSaved: dbResult.saved,
    fileSaved,
    dbError: dbResult.error,
  };
}

export async function resetRecipesData(): Promise<{
  data: RecipesPageData;
  dbSaved: boolean;
  fileSaved: boolean;
}> {
  return saveRecipesData(DEFAULT_RECIPES_DATA);
}
