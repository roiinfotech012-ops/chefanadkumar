"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionReveal from "../motion/SectionReveal";
import { useInView } from "@/lib/use-in-view";
import {
  DEFAULT_HOMEPAGE_DATA,
  type IntroSectionData,
} from "@/lib/homepage-types";

interface IntroProps {
  data?: IntroSectionData;
}

export default function Intro({ data = DEFAULT_HOMEPAGE_DATA.intro }: IntroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef);
  const slides = data.slides.length > 0 ? data.slides : DEFAULT_HOMEPAGE_DATA.intro.slides;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [slides.length, inView]);

  const currentSlide = slides[activeSlide % slides.length];

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative w-full bg-white pt-10 sm:pt-14 pb-4 px-4 sm:px-8 lg:px-12"
    >
      <div className="relative max-w-[1220px] mx-auto rounded-[28px] sm:rounded-[38px] bg-[#0B0B0A] text-white overflow-hidden shadow-[0_22px_60px_rgba(0,0,0,0.28)] ring-1 ring-black/10">
        <div className="absolute right-[4%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[radial-gradient(circle,rgba(220,165,76,0.14)_0%,transparent_70%)] rounded-full pointer-events-none" />

        <div className="px-6 sm:px-12 lg:px-16 pt-8 sm:pt-10 lg:pt-12 pb-0 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 pb-8 sm:pb-10 lg:pb-12">
              <SectionReveal direction="up">
                <div>
                  <h2 className="font-sans text-4xl sm:text-5xl md:text-[56px] font-bold tracking-tight leading-none">
                    <span className="text-white">{data.headingFirst} </span>
                    <span className="text-[#DCA54C]">{data.headingHighlight}</span>
                  </h2>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 110 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="h-[3px] bg-[#DCA54C] mt-3.5"
                  />
                </div>
              </SectionReveal>

              <SectionReveal direction="up" delay={0.15}>
                <div className="flex items-stretch gap-4 pt-0.5">
                  <span className="w-[5px] bg-[#DCA54C] shrink-0 rounded-xs" />
                  <h3 className="font-sans text-base sm:text-lg md:text-[21px] font-bold text-white leading-[1.35] tracking-tight">
                    {data.subheadingLine1}{" "}
                    <br className="hidden sm:inline" />
                    {data.subheadingLine2}
                  </h3>
                </div>
              </SectionReveal>

              <SectionReveal direction="up" delay={0.25}>
                <p className="font-sans text-xs sm:text-sm md:text-[15.5px] text-white/90 leading-[1.75] font-normal max-w-2xl whitespace-pre-line">
                  {data.body}
                </p>
              </SectionReveal>

              <SectionReveal direction="up" delay={0.35}>
                <div className="pt-1">
                  <Link
                    href={data.ctaHref || "/blog"}
                    data-cursor="BLOG"
                    className="group inline-flex items-stretch rounded-xl border-[1.5px] border-[#DCA54C] bg-[#0B0B0A] overflow-hidden shadow-[0_6px_25px_rgba(220,165,76,0.18)] hover:shadow-[0_8px_35px_rgba(220,165,76,0.38)] transition-all duration-300"
                  >
                    <span className="px-6 sm:px-7 py-3 font-sans text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] text-white group-hover:text-[#DCA54C] transition-colors flex items-center">
                      {data.ctaLabel}
                    </span>
                    <span className="px-4 sm:px-5 bg-[#DCA54C] text-[#0B0B0A] flex items-center justify-center group-hover:bg-[#ebba63] transition-colors">
                      <ArrowRight className="w-5 h-5 stroke-[2.2] group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </Link>
                </div>
              </SectionReveal>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center lg:items-end self-end">
              <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[440/523] select-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentSlide.id}-${currentSlide.baseSrc}`}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentSlide.baseSrc}
                      alt={currentSlide.alt}
                      fill
                      loading="eager"
                      unoptimized
                      sizes="(max-width: 1024px) 85vw, 420px"
                      className="object-contain object-bottom z-10"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-3 right-3 z-40 flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-[#DCA54C]/30">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View portrait ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeSlide % slides.length === idx
                          ? "w-5 bg-[#DCA54C]"
                          : "w-1.5 bg-white/35 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
