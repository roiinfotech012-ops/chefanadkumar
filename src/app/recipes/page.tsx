import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Users } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import { getRecipesData } from "@/lib/recipes-store";

export const dynamic = "force-dynamic";

export const metadata = constructMetadata({
  title: "Recipes | Executive Chef Anand Kumar",
  description:
    "Explore signature recipes, ingredients, and step-by-step culinary techniques by Executive Chef Anand Kumar.",
  path: "/recipes",
});

export default async function RecipesPage() {
  const data = await getRecipesData();
  const publishedRecipes = data.recipes.filter((r) => r.published);

  if (data.comingSoonMode || publishedRecipes.length === 0) {
    return (
      <section className="relative min-h-[82vh] w-full bg-obsidian text-ivory flex items-center justify-center px-4 overflow-hidden select-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-gold/5 blur-[160px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center justify-center text-center">
          <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-semibold text-white uppercase tracking-[0.26em]">
            {data.comingSoonTitle || "COMING SOON"}
          </h1>
          <div className="h-[3px] w-28 sm:w-36 bg-[#DCA54C] mt-5 rounded-full" />
        </div>
      </section>
    );
  }

  return (
    <section className="pt-32 pb-24 bg-obsidian text-ivory relative overflow-hidden min-h-screen">
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-gold/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="font-sans text-xs tracking-mega text-gold uppercase font-medium">
              {data.eyebrow}
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-ivory-light uppercase tracking-tight font-light">
            {data.titleFirst}{" "}
            <span className="italic text-gold font-normal">
              {data.titleHighlight}
            </span>
          </h1>

          <p className="font-sans text-base sm:text-lg text-ivory/70 max-w-xl mx-auto font-light leading-relaxed">
            {data.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {publishedRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="group rounded-3xl overflow-hidden bg-[#141413] border border-white/10 hover:border-gold/40 shadow-2xl transition-all duration-300 flex flex-col"
            >
              <Link
                href={`/recipes/${recipe.slug}`}
                className="relative w-full aspect-[4/3] overflow-hidden bg-black block"
              >
                <Image
                  src={recipe.image}
                  alt={recipe.name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                {recipe.category && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-gold/30 text-[11px] font-sans uppercase tracking-widest text-gold">
                    {recipe.category}
                  </span>
                )}
              </Link>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <h2 className="font-serif text-2xl sm:text-3xl text-ivory-light group-hover:text-gold transition-colors leading-snug">
                    {recipe.name}
                  </h2>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-ivory/60 font-sans">
                    {(recipe.prepTime || recipe.cookTime) && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gold" />
                        <span>
                          {[recipe.prepTime, recipe.cookTime]
                            .filter(Boolean)
                            .join(" • ")}
                        </span>
                      </span>
                    )}
                    {recipe.servings && (
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-gold" />
                        <span>{recipe.servings}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <Link
                    href={`/recipes/${recipe.slug}`}
                    className="inline-flex items-center justify-center gap-2.5 w-full py-3 px-5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] font-sans text-xs font-bold uppercase tracking-[0.18em] transition-colors"
                  >
                    <span>View Recipe</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
