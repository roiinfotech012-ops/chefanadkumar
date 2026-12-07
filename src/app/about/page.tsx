import Image from "next/image";
import Biography from "@/components/about/Biography";
import CareerTimeline from "@/components/about/CareerTimeline";
import Philosophy from "@/components/about/Philosophy";
import { constructMetadata } from "@/lib/seo";
import { getAboutData } from "@/lib/about-store";

export const dynamic = "force-dynamic";

export const metadata = constructMetadata({
  title: "About Executive Chef Anand Kumar | Biography & Culinary Philosophy",
  description:
    "Explore the international career journey, leadership philosophy, and culinary credentials of Executive Chef Anand Kumar.",
  path: "/about",
});

export default async function AboutPage() {
  const aboutData = await getAboutData();
  const { hero } = aboutData;

  return (
    <>
      {/* Editorial Hero */}
      <section className="relative min-h-[75vh] flex items-center justify-center bg-obsidian text-ivory pt-32 pb-20 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/5 blur-[160px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-8 sm:w-12 h-[1px] bg-gold" />
                <span className="font-sans text-xs tracking-mega text-gold uppercase font-medium">
                  {hero.subheading}
                </span>
              </div>

              <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl text-ivory-light uppercase tracking-tight font-light leading-[0.95]">
                {hero.titleFirst} <br />
                <span className="italic text-gold font-normal">
                  {hero.titleHighlight}
                </span>
              </h1>

              <p className="font-sans text-base sm:text-lg text-ivory/80 max-w-xl font-light leading-relaxed">
                {hero.description}
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                <div className="absolute inset-3 border border-gold/30 rounded-xl pointer-events-none z-20 group-hover:border-gold/60 transition-colors duration-500" />
                <Image
                  src={hero.portrait}
                  alt={hero.portraitName}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-top filter brightness-[0.95] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-70 z-10" />
                <div className="absolute bottom-5 left-5 right-5 z-20 text-center">
                  <span className="font-serif text-xl text-ivory font-light block">
                    {hero.portraitName}
                  </span>
                  <span className="font-sans text-[10px] tracking-widest uppercase text-gold block mt-0.5">
                    {hero.portraitRole}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Biography data={aboutData.biography} />
      <CareerTimeline data={aboutData.timeline} />
      <Philosophy data={aboutData.philosophy} />
    </>
  );
}
