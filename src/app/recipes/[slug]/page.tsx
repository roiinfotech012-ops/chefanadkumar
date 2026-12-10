import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  Flame,
  Users,
  ChefHat,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { getRecipeBySlug } from "@/lib/recipes-store";
import { constructMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

interface RecipeDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: RecipeDetailPageProps) {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) {
    return constructMetadata({
      title: "Recipe Not Found | Chef Anand Kumar",
      path: `/recipes/${slug}`,
    });
  }

  return constructMetadata({
    title: `${recipe.name} | Recipes — Chef Anand Kumar`,
    description:
      recipe.description ||
      `Step-by-step recipe for ${recipe.name} by Executive Chef Anand Kumar.`,
    path: `/recipes/${recipe.slug}`,
  });
}

export default async function RecipeDetailPage({
  params,
}: RecipeDetailPageProps) {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);

  if (!recipe) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-obsidian text-ivory pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-20 right-1/4 w-[520px] h-[520px] bg-gold/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 space-y-10">
        {/* Back Link */}
        <div>
          <Link
            href="/recipes"
            className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-gold hover:text-ivory transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Recipes</span>
          </Link>
        </div>

        {/* Header */}
        <header className="space-y-4">
          {recipe.category && (
            <span className="inline-block px-3.5 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold font-sans text-xs uppercase tracking-widest">
              {recipe.category}
            </span>
          )}

          <h1 className="font-serif text-4xl sm:text-6xl text-ivory-light font-light leading-tight">
            {recipe.name}
          </h1>

          {recipe.description && (
            <p className="font-sans text-base sm:text-lg text-ivory/75 leading-relaxed font-light max-w-3xl whitespace-pre-line">
              {recipe.description}
            </p>
          )}
        </header>

        {/* Meta Info Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 text-gold text-xs uppercase tracking-wider mb-1">
              <Clock className="w-4 h-4" />
              <span>Prep Time</span>
            </div>
            <p className="font-serif text-xl text-ivory-light">
              {recipe.prepTime || "—"}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 text-gold text-xs uppercase tracking-wider mb-1">
              <Flame className="w-4 h-4" />
              <span>Cook Time</span>
            </div>
            <p className="font-serif text-xl text-ivory-light">
              {recipe.cookTime || "—"}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 text-gold text-xs uppercase tracking-wider mb-1">
              <Users className="w-4 h-4" />
              <span>Servings</span>
            </div>
            <p className="font-serif text-xl text-ivory-light">
              {recipe.servings || "—"}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 text-gold text-xs uppercase tracking-wider mb-1">
              <ChefHat className="w-4 h-4" />
              <span>Difficulty</span>
            </div>
            <p className="font-serif text-xl text-ivory-light">
              {recipe.difficulty || "—"}
            </p>
          </div>
        </div>

        {/* Full HD Dish Image */}
        <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-black">
          <Image
            src={recipe.image}
            alt={recipe.name}
            fill
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        {/* Long Description / Full Culinary Story */}
        {recipe.longDescription?.trim() && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#141413] border border-white/10 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-gold uppercase tracking-wide">
              About This Dish
            </h2>
            <div className="space-y-4 font-sans text-sm sm:text-base text-ivory/85 leading-relaxed whitespace-pre-line">
              {recipe.longDescription}
            </div>
          </div>
        )}

        {/* Ingredients + Instructions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-[#141413] border border-white/10 space-y-5 h-fit">
            <h2 className="font-serif text-2xl sm:text-3xl text-gold uppercase tracking-wide">
              Ingredients
            </h2>
            {recipe.ingredients.length > 0 ? (
              <ul className="space-y-3 font-sans text-sm sm:text-base text-ivory/85">
                {recipe.ingredients.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ivory/50">No ingredients listed yet.</p>
            )}
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#141413] border border-white/10 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl text-gold uppercase tracking-wide">
              Method &amp; Instructions
            </h2>
            {recipe.instructions.length > 0 ? (
              <ol className="space-y-5 font-sans text-sm sm:text-base text-ivory/85">
                {recipe.instructions.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <span className="w-7 h-7 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-ivory/50">No steps listed yet.</p>
            )}
          </div>
        </div>

        {/* Chef's Notes */}
        {recipe.chefNotes && (
          <div className="p-6 sm:p-8 rounded-3xl bg-gold/5 border border-gold/25 space-y-3">
            <div className="flex items-center gap-2 text-gold">
              <Sparkles className="w-4 h-4" />
              <span className="font-sans text-xs uppercase tracking-widest font-semibold">
                Chef&apos;s Notes &amp; Plating Tips
              </span>
            </div>
            <p className="font-sans text-sm sm:text-base text-ivory/85 leading-relaxed whitespace-pre-line">
              {recipe.chefNotes}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
