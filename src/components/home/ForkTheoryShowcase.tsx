"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useInView } from "@/lib/use-in-view";
import {
  DEFAULT_HOMEPAGE_DATA,
  type ForkTheorySectionData,
} from "@/lib/homepage-types";

interface ForkTheoryShowcaseProps {
  data?: ForkTheorySectionData;
}

export default function ForkTheoryShowcase({
  data = DEFAULT_HOMEPAGE_DATA.forkTheory,
}: ForkTheoryShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef);
  const cards =
    data.cards.length > 0 ? data.cards : DEFAULT_HOMEPAGE_DATA.forkTheory.cards;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const total = cards.length;

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  useEffect(() => {
    if (!inView || isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, handleNext, inView]);

  const safeIdx = activeIndex % total;
  const prevCard = cards[(safeIdx - 1 + total) % total];
  const currentCard = cards[safeIdx];
  const nextCard = cards[(safeIdx + 1) % total];

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FAF6F2] py-16 sm:py-24 px-3 sm:px-6 lg:px-10 overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="ForkTheory Consultancy Showcase"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-12 sm:mb-16 flex flex-col items-center justify-center">
          <h2 className="text-center font-sans text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#141414] uppercase tracking-[0.22em]">
            {data.heading}
          </h2>
          <div className="h-[3px] w-24 sm:w-28 bg-[#DCA54C] mt-3 rounded-full" />
        </div>

        <div className="relative flex items-center justify-center gap-3 sm:gap-5 lg:gap-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Previous: ${prevCard.title}`}
            className="hidden md:block relative w-[110px] lg:w-[138px] xl:w-[155px] h-[300px] lg:h-[345px] xl:h-[365px] rounded-[18px] overflow-hidden shrink-0 shadow-[0_12px_30px_rgba(0,0,0,0.12)] group cursor-pointer focus:outline-none"
          >
            <Image
              src={prevCard.image}
              alt={prevCard.title}
              fill
              loading="lazy"
              unoptimized
              sizes="160px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
            <div className="absolute bottom-5 left-3.5 right-3 text-left">
              <span className="font-serif text-[13px] lg:text-[15px] leading-[1.25] tracking-[0.06em] uppercase text-white/95 block">
                {prevCard.peekLabel.split(" ").map((word, i) => (
                  <span key={i} className="block">
                    {word}
                  </span>
                ))}
              </span>
            </div>
          </button>

          <div className="relative w-full max-w-[1040px] bg-white p-1.5 sm:p-2 rounded-[26px] sm:rounded-[30px] shadow-[0_24px_65px_rgba(0,0,0,0.10)]">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Card"
              className="absolute left-[-16px] sm:left-[-24px] top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-[0_6px_22px_rgba(0,0,0,0.16)] flex items-center justify-center text-[#191A1C] hover:bg-[#FAF6F2] hover:scale-105 active:scale-95 transition-all cursor-pointer focus:outline-none"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8]" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Card"
              className="absolute right-[-16px] sm:right-[-24px] top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-[0_6px_22px_rgba(0,0,0,0.16)] flex items-center justify-center text-[#191A1C] hover:bg-[#FAF6F2] hover:scale-105 active:scale-95 transition-all cursor-pointer focus:outline-none"
            >
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8]" />
            </button>

            <div className="relative w-full min-h-[420px] sm:min-h-[470px] lg:min-h-[500px] rounded-[22px] sm:rounded-[24px] overflow-hidden bg-[#191A1C]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentCard.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 w-full min-h-[420px] sm:min-h-[470px] lg:min-h-[500px]"
                >
                  <div className="relative lg:col-span-6 min-h-[260px] sm:min-h-[320px] lg:h-full w-full overflow-hidden">
                    <Image
                      src={currentCard.image}
                      alt={currentCard.title}
                      fill
                      loading="lazy"
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover"
                    />
                  </div>

                  <div className="relative lg:col-span-6 bg-[#191A1C] px-7 sm:px-10 lg:px-11 py-8 sm:py-9 lg:py-10 flex flex-col justify-center text-left overflow-hidden">
                    <svg
                      viewBox="0 0 220 180"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute -bottom-6 -right-4 w-44 sm:w-52 h-auto text-white/[0.07] pointer-events-none"
                    >
                      <circle cx="95" cy="145" r="72" stroke="currentColor" strokeWidth="2" />
                      <circle cx="95" cy="145" r="54" stroke="currentColor" strokeWidth="1.5" />
                      <path
                        d="M148 165 L188 68 M188 68 L178 44 M188 68 L188 41 M188 68 L198 44 M175 62 C180 72, 194 72, 200 62"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>

                    <div className="flex items-center gap-3.5 mb-2.5">
                      <span className="font-serif text-sm sm:text-[15px] tracking-[0.14em] uppercase text-[#C99B3B]">
                        {currentCard.subtitle}
                      </span>
                      <span className="w-12 sm:w-14 h-[1px] bg-[#C99B3B]/75" />
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-white uppercase tracking-[0.05em] font-normal leading-[1.12] mb-4 sm:mb-5">
                      {currentCard.title}
                    </h2>

                    <p className="font-sans text-xs sm:text-[13px] lg:text-[13.5px] text-[#D2D2D2] leading-[1.68] font-light max-w-[460px] mb-6 sm:mb-7 whitespace-pre-line">
                      {currentCard.description}
                    </p>

                    <div className="relative z-10">
                      <Link
                        href={currentCard.ctaHref || "/contact"}
                        className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#D5A748] hover:bg-[#E0B456] text-[#171412] font-sans text-xs sm:text-[13px] font-semibold tracking-wide transition-all duration-300 shadow-[0_6px_20px_rgba(213,167,72,0.28)]"
                      >
                        <span>{currentCard.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next: ${nextCard.title}`}
            className="hidden md:block relative w-[110px] lg:w-[138px] xl:w-[155px] h-[300px] lg:h-[345px] xl:h-[365px] rounded-[18px] overflow-hidden shrink-0 shadow-[0_12px_30px_rgba(0,0,0,0.12)] group cursor-pointer focus:outline-none"
          >
            <Image
              src={nextCard.image}
              alt={nextCard.title}
              fill
              loading="lazy"
              unoptimized
              sizes="160px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
            <div className="absolute bottom-5 left-3.5 right-3 text-left">
              <span className="font-serif text-[13px] lg:text-[15px] leading-[1.25] tracking-[0.06em] uppercase text-white/95 block">
                {nextCard.peekLabel.split(" ").map((word, i) => (
                  <span key={i} className="block">
                    {word}
                  </span>
                ))}
              </span>
            </div>
          </button>
        </div>

        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2.5">
          {cards.map((card, idx) => {
            const isActive = idx === safeIdx;
            return (
              <button
                key={`ft-dot-${card.id}`}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={`Go to card ${idx + 1}: ${card.title}`}
                className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${
                  isActive
                    ? "bg-[#C89B3C] scale-110"
                    : "bg-[#D9D4CE] hover:bg-[#C89B3C]/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
