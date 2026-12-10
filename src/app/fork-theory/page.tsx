import ForkTheoryBook from "@/components/fork-theory/ForkTheoryBook";
import { constructMetadata } from "@/lib/seo";
import { getForkTheoryData } from "@/lib/fork-theory-store";

export const dynamic = "force-dynamic";

export const metadata = constructMetadata({
  title: "Fork Theory | Crafting Profitable Dining Experiences",
  description:
    "Explore the official Fork Theory consultancy brochure as an interactive menu book — restaurant concept development, menu engineering, kitchen workflow, SOP audits, and multi-unit scalability.",
  path: "/fork-theory",
});

export default async function ForkTheoryPage() {
  const data = await getForkTheoryData();

  return (
    <section className="pt-28 sm:pt-32 pb-20 bg-obsidian text-ivory relative min-h-screen overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gold/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-[1680px] mx-auto px-3 sm:px-6 lg:px-8 relative z-10 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#DCA54C]" />
            <span className="font-sans text-xs tracking-[0.24em] text-[#DCA54C] uppercase font-semibold">
              {data.eyebrow}
            </span>
            <span className="w-8 h-[1px] bg-[#DCA54C]" />
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-ivory-light uppercase tracking-tight font-light">
            {data.titleFirst}{" "}
            <span className="italic text-[#DCA54C] font-normal">
              {data.titleHighlight}
            </span>
          </h1>
        </div>

        <ForkTheoryBook pages={data.pages} />
      </div>
    </section>
  );
}
