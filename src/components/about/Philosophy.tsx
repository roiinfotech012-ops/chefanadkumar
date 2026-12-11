"use client";

import { CheckCircle2 } from "lucide-react";
import SectionReveal from "../motion/SectionReveal";
import MagneticButton from "../motion/MagneticButton";
import {
  DEFAULT_ABOUT_DATA,
  type AboutPhilosophyData,
} from "@/lib/about-types";

interface PhilosophyProps {
  data?: AboutPhilosophyData;
}

export default function Philosophy({
  data = DEFAULT_ABOUT_DATA.philosophy,
}: PhilosophyProps) {
  return (
    <section className="py-20 sm:py-28 bg-ivory text-obsidian relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        <div className="max-w-3xl space-y-4">
          <SectionReveal direction="up">
            <div className="flex items-center gap-3">
              <span className="w-10 h-[1.5px] bg-gold-dark" />
              <span className="font-sans text-xs tracking-mega text-gold-dark uppercase font-semibold">
                {data.eyebrow}
              </span>
            </div>
          </SectionReveal>

          <SectionReveal direction="up" delay={0.1}>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-obsidian font-light leading-tight">
              {data.heading}
            </h2>
          </SectionReveal>
        </div>

        <SectionReveal direction="up" delay={0.2}>
          <div className="p-8 sm:p-12 rounded-3xl bg-obsidian text-ivory-light border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute right-0 bottom-0 translate-x-10 translate-y-10 w-64 h-64 bg-[radial-gradient(circle,rgba(200,167,107,0.12)_0%,transparent_70%)] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-3xl space-y-4">
              <span className="font-sans text-xs uppercase tracking-mega text-gold font-semibold block">
                {data.mantraEyebrow}
              </span>
              <p className="font-serif text-3xl sm:text-4xl md:text-5xl text-ivory-light uppercase tracking-tight font-light">
                &ldquo;{data.mantra}&rdquo;
              </p>
              <p className="font-sans text-sm sm:text-base text-ivory/70 leading-relaxed font-light pt-2">
                {data.mantraDescription}
              </p>
            </div>
          </div>
        </SectionReveal>

        <div className="space-y-6">
          <h3 className="font-serif text-2xl sm:text-3xl text-obsidian font-light">
            {data.pillarsHeading}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.pillars.map((pillar, idx) => (
              <SectionReveal key={idx} direction="up" delay={idx * 0.05}>
                <div className="p-6 rounded-2xl bg-ivory-dark/40 border border-obsidian/5 flex items-start gap-4 hover:bg-ivory-dark/70 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold-dark shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-gold-dark" />
                  </div>
                  <p className="font-sans text-sm sm:text-base text-espresso/90 leading-relaxed font-normal">
                    {pillar}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>

        <SectionReveal direction="up">
          <div className="pt-8 border-t border-obsidian/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-serif text-2xl text-obsidian font-light">
                {data.ctaHeading}
              </h4>
              <p className="font-sans text-sm text-espresso/70 mt-1">
                {data.ctaSubtitle}
              </p>
            </div>

            <MagneticButton href={data.ctaHref || "/contact"}>
              <span className="inline-flex items-center px-8 py-3.5 bg-obsidian text-ivory-light rounded-full font-sans text-xs uppercase tracking-widest font-semibold hover:bg-gold-dark hover:text-white transition-all shadow-lg">
                {data.ctaLabel}
              </span>
            </MagneticButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
