"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Trash2, ExternalLink, ArrowLeft } from "lucide-react";
import {
  slugifyRecipeName,
  type RecipeItem,
  type RecipesPageData,
} from "@/lib/recipes-types";
import ImageField from "./ImageField";
import AdminDataTable from "./AdminDataTable";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls =
  "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

export function RecipesSettingsEditor({
  data,
  onChange,
}: {
  data: RecipesPageData;
  onChange: (next: RecipesPageData) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-white uppercase tracking-wider">
              Coming Soon Mode
            </h3>
            <p className="text-xs text-white/60 mt-1">
              When enabled (or when 0 recipes are published), /recipes displays the Coming Soon screen. Turn off once you publish recipes.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={data.comingSoonMode}
              onChange={(e) =>
                onChange({ ...data, comingSoonMode: e.target.checked })
              }
              className="w-5 h-5 accent-[#C8A76B] cursor-pointer"
            />
            <span className="text-xs font-semibold uppercase tracking-wider text-gold">
              {data.comingSoonMode ? "ON" : "OFF"}
            </span>
          </label>
        </div>

        <div>
          <label className={labelCls}>Coming Soon Heading</label>
          <input
            className={inputCls}
            value={data.comingSoonTitle}
            onChange={(e) =>
              onChange({ ...data, comingSoonTitle: e.target.value })
            }
          />
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Recipes Page Header (Shown When Recipes Are Published)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>Eyebrow</label>
            <input
              className={inputCls}
              value={data.eyebrow}
              onChange={(e) => onChange({ ...data, eyebrow: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Heading (White)</label>
            <input
              className={inputCls}
              value={data.titleFirst}
              onChange={(e) =>
                onChange({ ...data, titleFirst: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Heading (Gold Italic)</label>
            <input
              className={inputCls}
              value={data.titleHighlight}
              onChange={(e) =>
                onChange({ ...data, titleHighlight: e.target.value })
              }
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>Subheading</label>
          <textarea
            rows={2}
            className={inputCls}
            value={data.subheading}
            onChange={(e) => onChange({ ...data, subheading: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}

export function RecipesAddEditor({
  data,
  onChange,
  onAdded,
}: {
  data: RecipesPageData;
  onChange: (next: RecipesPageData) => void;
  onAdded?: () => void;
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Signature Dish");
  const [image, setImage] = useState("/images/home-categories/signature-dishes.jpg");
  const [prepTime, setPrepTime] = useState("20 mins");
  const [cookTime, setCookTime] = useState("25 mins");
  const [servings, setServings] = useState("2 Servings");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [description, setDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [ingredientsText, setIngredientsText] = useState("");
  const [instructionsText, setInstructionsText] = useState("");
  const [chefNotes, setChefNotes] = useState("");
  const [published, setPublished] = useState(true);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const newRecipe: RecipeItem = {
      id: `recipe-${Date.now()}`,
      slug: slugifyRecipeName(name.trim()),
      name: name.trim(),
      image: image.trim() || "/images/home-categories/signature-dishes.jpg",
      category: category.trim() || "Signature Dish",
      prepTime: prepTime.trim() || "20 mins",
      cookTime: cookTime.trim() || "25 mins",
      servings: servings.trim() || "2 Servings",
      difficulty: difficulty.trim() || "Intermediate",
      description: description.trim(),
      longDescription: longDescription.trim(),
      ingredients: ingredientsText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      instructions: instructionsText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      chefNotes: chefNotes.trim(),
      published,
    };

    onChange({
      ...data,
      comingSoonMode: false,
      recipes: [newRecipe, ...data.recipes],
    });
    setName("");
    setDescription("");
    setLongDescription("");
    setIngredientsText("");
    setInstructionsText("");
    setChefNotes("");
    if (onAdded) onAdded();
  };

  return (
    <form onSubmit={handleCreate} className="space-y-5">
      <ImageField
        label="Recipe Cover Image"
        value={image}
        aspectClass="aspect-video"
        onChange={setImage}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Recipe Name *</label>
          <input
            required
            className={inputCls}
            value={name}
            placeholder="e.g. Saffron Truffle Risotto"
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Category</label>
          <input
            className={inputCls}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label className={labelCls}>Prep Time</label>
          <input className={inputCls} value={prepTime} onChange={(e) => setPrepTime(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Cook Time</label>
          <input className={inputCls} value={cookTime} onChange={(e) => setCookTime(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Servings</label>
          <input className={inputCls} value={servings} onChange={(e) => setServings(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Difficulty</label>
          <input className={inputCls} value={difficulty} onChange={(e) => setDifficulty(e.target.value)} />
        </div>
      </div>

      <div>
        <label className={labelCls}>Short Description</label>
        <textarea
          rows={2}
          className={inputCls}
          value={description}
          placeholder="Brief summary shown on recipe cards..."
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div>
        <label className={labelCls}>Long Description (Optional)</label>
        <textarea
          rows={5}
          className={inputCls}
          value={longDescription}
          placeholder="Write the full culinary story, flavor profile, inspiration, and detailed overview of the dish..."
          onChange={(e) => setLongDescription(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Ingredients (One per line)</label>
          <textarea
            rows={5}
            className={inputCls}
            value={ingredientsText}
            placeholder="200g Arborio rice&#10;1 pinch Kashmiri saffron"
            onChange={(e) => setIngredientsText(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Instructions (One step per line)</label>
          <textarea
            rows={5}
            className={inputCls}
            value={instructionsText}
            placeholder="Toast the rice gently in butter&#10;Add warm stock ladle by ladle"
            onChange={(e) => setInstructionsText(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>Chef&apos;s Notes (Optional)</label>
        <textarea
          rows={2}
          className={inputCls}
          value={chefNotes}
          onChange={(e) => setChefNotes(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
        <label className="inline-flex items-center gap-2 text-xs text-white/80 cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="w-4 h-4 accent-[#C8A76B] cursor-pointer"
          />
          <span>Publish immediately (visible on /recipes)</span>
        </label>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Recipe</span>
        </button>
      </div>
    </form>
  );
}

export function RecipesListEditor({
  data,
  onChange,
}: {
  data: RecipesPageData;
  onChange: (next: RecipesPageData) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAddRecipe = () => {
    const id = `recipe-${Date.now()}`;
    const newRecipe: RecipeItem = {
      id,
      slug: `signature-dish-${Date.now().toString().slice(-4)}`,
      name: "New Signature Dish",
      image: "/images/home-categories/signature-dishes.jpg",
      category: "Signature Dish",
      prepTime: "20 mins",
      cookTime: "25 mins",
      servings: "2 Servings",
      difficulty: "Intermediate",
      description:
        "A refined culinary creation crafted by Executive Chef Anand Kumar.",
      ingredients: [
        "Ingredient 1 (with measurement)",
        "Ingredient 2 (with measurement)",
      ],
      instructions: [
        "Step 1: Prepare and season the primary ingredients.",
        "Step 2: Cook to perfection and plate with garnish.",
      ],
      chefNotes: "Serve warm on a pre-heated artisan ceramic plate.",
      published: true,
    };

    onChange({
      ...data,
      comingSoonMode: false,
      recipes: [newRecipe, ...data.recipes],
    });
    setEditingId(id);
  };

  const updateRecipe = (id: string, patch: Partial<RecipeItem>) => {
    onChange({
      ...data,
      recipes: data.recipes.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    });
  };

  const deleteRecipe = (id: string, name: string) => {
    if (!window.confirm(`Delete recipe "${name}"?`)) return;
    if (editingId === id) setEditingId(null);
    onChange({
      ...data,
      recipes: data.recipes.filter((r) => r.id !== id),
    });
  };

  const activeRecipes = editingId
    ? data.recipes.filter((r) => r.id === editingId)
    : [];

  if (!editingId) {
    return (
      <AdminDataTable
        rows={data.recipes.map((r) => ({
          id: r.id,
          image: r.image,
          title: r.name,
          subtitle: r.slug,
          meta: `${r.category} • ${r.prepTime}`,
          statusLabel: r.published ? "Published" : "Draft",
          statusTone: r.published ? "green" : "amber",
          filterValue: r.published ? "Published" : "Draft",
          viewHref: `/recipes/${r.slug}`,
        }))}
        metaHeader="CATEGORY & TIME"
        searchPlaceholder="Search recipes by name..."
        filterOptions={["Published", "Draft"]}
        filterAllLabel="All statuses"
        addButtonLabel="Add New Recipe"
        onAdd={handleAddRecipe}
        onEdit={(id) => setEditingId(id)}
        onDelete={(id) => {
          const r = data.recipes.find((x) => x.id === id);
          if (r) deleteRecipe(r.id, r.name);
        }}
        emptyText="No recipes added yet."
      />
    );
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => setEditingId(null)}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-gold" />
        <span>Back to All Recipes</span>
      </button>

      <div className="space-y-6">
        {activeRecipes.map((recipe, idx) => (
            <div
              key={recipe.id}
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-white uppercase">
                    Recipe #{idx + 1}: {recipe.name}
                  </span>
                  <label className="inline-flex items-center gap-1.5 text-xs text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={recipe.published}
                      onChange={(e) =>
                        updateRecipe(recipe.id, { published: e.target.checked })
                      }
                      className="accent-[#C8A76B]"
                    />
                    <span>{recipe.published ? "Published" : "Draft"}</span>
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/recipes/${recipe.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gold"
                  >
                    <span>View Page</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => deleteRecipe(recipe.id, recipe.name)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-xs text-red-300 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

              <ImageField
                label="Dish Photo"
                value={recipe.image}
                aspectClass="aspect-[4/3]"
                onChange={(image) => updateRecipe(recipe.id, { image })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Food Name</label>
                  <input
                    className={inputCls}
                    value={recipe.name}
                    onChange={(e) => {
                      const name = e.target.value;
                      updateRecipe(recipe.id, {
                        name,
                        slug: slugifyRecipeName(name),
                      });
                    }}
                  />
                </div>
                <div>
                  <label className={labelCls}>Page URL Slug (/recipes/...)</label>
                  <input
                    className={inputCls}
                    value={recipe.slug}
                    onChange={(e) =>
                      updateRecipe(recipe.id, {
                        slug: slugifyRecipeName(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div>
                  <label className={labelCls}>Category</label>
                  <input
                    className={inputCls}
                    value={recipe.category}
                    onChange={(e) =>
                      updateRecipe(recipe.id, { category: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Prep Time</label>
                  <input
                    className={inputCls}
                    value={recipe.prepTime}
                    onChange={(e) =>
                      updateRecipe(recipe.id, { prepTime: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Cook Time</label>
                  <input
                    className={inputCls}
                    value={recipe.cookTime}
                    onChange={(e) =>
                      updateRecipe(recipe.id, { cookTime: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Servings</label>
                  <input
                    className={inputCls}
                    value={recipe.servings}
                    onChange={(e) =>
                      updateRecipe(recipe.id, { servings: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Difficulty</label>
                  <input
                    className={inputCls}
                    value={recipe.difficulty}
                    onChange={(e) =>
                      updateRecipe(recipe.id, { difficulty: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Short Description</label>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={recipe.description}
                  onChange={(e) =>
                    updateRecipe(recipe.id, { description: e.target.value })
                  }
                />
              </div>

              <div>
                <label className={labelCls}>Long Description (Optional)</label>
                <textarea
                  rows={5}
                  className={inputCls}
                  value={recipe.longDescription || ""}
                  placeholder="Write the full culinary story, flavor profile, inspiration, and detailed overview of the dish..."
                  onChange={(e) =>
                    updateRecipe(recipe.id, { longDescription: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>
                    Ingredients (One per line)
                  </label>
                  <textarea
                    rows={6}
                    className={inputCls}
                    value={recipe.ingredients.join("\n")}
                    onChange={(e) =>
                      updateRecipe(recipe.id, {
                        ingredients: e.target.value.split("\n"),
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>
                    Preparation Steps (One step per line)
                  </label>
                  <textarea
                    rows={6}
                    className={inputCls}
                    value={recipe.instructions.join("\n")}
                    onChange={(e) =>
                      updateRecipe(recipe.id, {
                        instructions: e.target.value.split("\n"),
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Chef&apos;s Notes &amp; Plating Tips</label>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={recipe.chefNotes}
                  onChange={(e) =>
                    updateRecipe(recipe.id, { chefNotes: e.target.value })
                  }
                />
              </div>
            </div>
          ))}
        </div>
    </div>
  );
}
