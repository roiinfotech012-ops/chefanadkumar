"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/lib/use-in-view";
import {
  DEFAULT_HOMEPAGE_DATA,
  type HeroSectionData,
} from "@/lib/homepage-types";

interface HeroProps {
  data?: HeroSectionData;
}

export default function Hero({ data = DEFAULT_HOMEPAGE_DATA.hero }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef);
  const [activeSlide, setActiveSlide] = useState(0);
  const [hasTransitioned, setHasTransitioned] = useState(false);

  const extraSlides = data.extraSlides || [];
  const slideImages = [
    data.slide1.image,
    data.slide2.image,
    data.slide3.image,
    ...extraSlides.map((s) => s.image),
  ];
  const totalSlides = slideImages.length;
  const menuLinks = data.slide3.links;

  const goToSlide = useCallback((nextIdx: number) => {
    setHasTransitioned(true);
    setActiveSlide(nextIdx);
  }, []);

  useEffect(() => {
    const preloadTimer = setTimeout(() => {
      slideImages.slice(1).forEach((src) => {
        if (!src) return;
        const img = new window.Image();
        img.src = src;
      });
    }, 1500);
    return () => clearTimeout(preloadTimer);
  }, [totalSlides, data.slide2.image, data.slide3.image]);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      setHasTransitioned(true);
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => clearInterval(timer);
  }, [totalSlides, inView]);

  const isFirstStatic = activeSlide === 0 && !hasTransitioned;

  const getImageVariants = (slideIdx: number) => {
    if (slideIdx === 0 && !hasTransitioned) {
      return {
        initial: { scale: 1, opacity: 1 },
        animate: { scale: 1, opacity: 1 },
        exit: { opacity: 0 },
      };
    }
    return {
      initial: { scale: 1.04, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { opacity: 0 },
    };
  };

  const getTextVariants = (slideIdx: number) => {
    if (slideIdx === 0 && !hasTransitioned) {
      return {
        initial: { y: 0, opacity: 1 },
        animate: { y: 0, opacity: 1 },
        exit: { y: -12, opacity: 0 },
      };
    }
    return {
      initial: { y: 18, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      exit: { y: -12, opacity: 0 },
    };
  };

  const imageVariants = getImageVariants(activeSlide);
  const textVariants = getTextVariants(activeSlide);

  // Per-slide mobile focal positioning mathematically centered so Chef Anand Kumar lands in the exact middle of actual phone screens
  const getMobileObjectPosition = (slideIdx: number) => {
    if (slideIdx === 0) return "object-[88%_14%] sm:object-[86%_14%] lg:object-center";
    if (slideIdx === 1) return "object-[3%_10%] sm:object-[6%_10%] lg:object-center";
    if (slideIdx === 2) return "object-[93%_10%] sm:object-[90%_10%] lg:object-center";
    return "object-top lg:object-center";
  };

  return (
    <section
      className="relative w-full bg-[#050505] overflow-hidden select-none"
      aria-label="Executive Chef Anand Kumar Hero Showcase"
    >
      <div className="relative w-full h-[560px] sm:h-[640px] lg:h-auto lg:aspect-[16/9] lg:max-h-[100vh] flex items-end lg:items-center bg-[#050505] overflow-hidden">
        {/* Full-Bleed Fixed-Size Hero Image */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={`hero-img-${activeSlide}-${slideImages[activeSlide]}`}
              variants={imageVariants}
              initial={isFirstStatic ? false : "initial"}
              animate="animate"
              exit="exit"
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-0 will-change-[transform,opacity]"
            >
              <Image
                src={slideImages[activeSlide]}
                alt={`Executive Chef Anand Kumar Banner ${activeSlide + 1}`}
                fill
                priority
                fetchPriority="high"
                loading="eager"
                decoding="sync"
                quality={100}
                unoptimized
                sizes="100vw"
                className={`object-cover ${getMobileObjectPosition(activeSlide)}`}
              />
            </motion.div>
          </AnimatePresence>
          {/* Mobile top vignette for logo clarity & bottom gradient for clean editorial text legibility */}
          <div className="lg:hidden absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050505]/70 via-[#050505]/20 to-transparent z-10 pointer-events-none" />
          <div className="lg:hidden absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent z-10 pointer-events-none" />
        </div>

        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 pb-16 sm:pb-16 lg:py-0">
          <AnimatePresence mode="wait" initial={false}>
            {activeSlide === 0 && (
              <motion.div
                key="hero-text-0"
                variants={textVariants}
                initial={isFirstStatic ? false : "initial"}
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.95,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full lg:w-[54%] flex flex-col items-start text-left"
              >
                <div className="flex items-center gap-4 mb-4 sm:mb-5">
                  <span className="w-10 sm:w-12 h-[2px] bg-[#D5A753]" />
                  <span className="font-sans text-xs sm:text-sm tracking-[0.34em] text-white/90 uppercase font-medium">
                    {data.slide1.eyebrow}
                  </span>
                </div>

                <h1 className="font-sans text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-tight leading-[1.06]">
                  <span className="text-white">{data.slide1.titleFirst} </span>
                  <span className="text-[#DFB668]">{data.slide1.titleHighlight}</span>
                </h1>

                <p className="font-sans text-xs sm:text-sm lg:text-[15px] tracking-[0.3em] text-white/85 uppercase mt-4 sm:mt-5 font-normal">
                  {data.slide1.subtitle}
                </p>

                <Link
                  href={data.slide1.ctaHref || "/about"}
                  className="group inline-flex items-center gap-5 mt-8 sm:mt-11 px-7 sm:px-9 py-3.5 sm:py-4 border border-[#C89D4C] bg-black/30 hover:bg-[#C89D4C] text-white hover:text-[#080808] font-sans text-xs sm:text-sm tracking-[0.26em] uppercase font-medium transition-all duration-300"
                >
                  <span>{data.slide1.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </motion.div>
            )}

            {activeSlide === 1 && (
              <motion.div
                key="hero-text-1"
                variants={textVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.95,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full lg:w-[54%] lg:ml-auto flex flex-col items-start text-left"
              >
                <h2 className="font-sans text-4xl sm:text-6xl lg:text-[70px] font-bold tracking-tight leading-[1.08]">
                  <span className="text-[#B4B4B4]">{data.slide2.titleFirst} </span>
                  <span className="text-white">{data.slide2.titleHighlight}</span>
                </h2>

                <Link
                  href={data.slide2.ctaHref || "/portfolio"}
                  className="group inline-flex flex-col items-start mt-7 sm:mt-9"
                >
                  <span className="inline-flex items-center gap-5 font-sans text-sm sm:text-lg lg:text-[21px] tracking-[0.28em] text-white group-hover:text-[#DFB668] uppercase font-normal transition-colors pb-3">
                    <span>{data.slide2.ctaLabel}</span>
                    <ArrowRight className="w-5 h-5 text-white group-hover:text-[#DFB668] group-hover:translate-x-1.5 transition-all duration-300" />
                  </span>
                  <span className="w-[88%] h-[1.5px] bg-white/80 group-hover:bg-[#DFB668] transition-colors duration-300" />
                </Link>
              </motion.div>
            )}

            {activeSlide === 2 && (
              <motion.div
                key="hero-text-2"
                variants={textVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.95,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full lg:w-[46%] flex items-stretch text-left"
              >
                <div className="relative w-[2px] bg-white/20 mr-5 sm:mr-10 lg:mr-12 shrink-0">
                  <div className="absolute top-0 left-0 w-full h-10 sm:h-14 bg-[#D5A753]" />
                </div>

                <div className="flex-1 flex flex-col justify-between py-1 space-y-3 sm:space-y-5 lg:space-y-6">
                  {menuLinks.map((item, idx) => (
                    <Link
                      key={`${item.label}-${idx}`}
                      href={item.href || "/"}
                      className={`group flex items-center justify-between pb-2.5 sm:pb-4 lg:pb-5 ${
                        idx < menuLinks.length - 1
                          ? "border-b border-white/15"
                          : ""
                      }`}
                    >
                      <span className="font-sans text-sm sm:text-xl lg:text-[24px] tracking-[0.24em] sm:tracking-[0.28em] text-white/95 group-hover:text-[#DFB668] uppercase font-light transition-colors duration-300">
                        {item.label}
                      </span>
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white/80 group-hover:text-[#DFB668] group-hover:translate-x-1.5 transition-all duration-300" />
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
            {activeSlide >= 3 && extraSlides[activeSlide - 3] && (
              <motion.div
                key={`hero-text-extra-${extraSlides[activeSlide - 3].id}`}
                variants={textVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.95,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full lg:w-[54%] flex flex-col items-start text-left"
              >
                {extraSlides[activeSlide - 3].eyebrow && (
                  <div className="flex items-center gap-4 mb-4 sm:mb-5">
                    <span className="w-10 sm:w-12 h-[2px] bg-[#D5A753]" />
                    <span className="font-sans text-xs sm:text-sm tracking-[0.34em] text-white/90 uppercase font-medium">
                      {extraSlides[activeSlide - 3].eyebrow}
                    </span>
                  </div>
                )}

                {(extraSlides[activeSlide - 3].titleFirst ||
                  extraSlides[activeSlide - 3].titleHighlight) && (
                  <h2 className="font-sans text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-tight leading-[1.06]">
                    <span className="text-white">
                      {extraSlides[activeSlide - 3].titleFirst}{" "}
                    </span>
                    <span className="text-[#DFB668]">
                      {extraSlides[activeSlide - 3].titleHighlight}
                    </span>
                  </h2>
                )}

                {extraSlides[activeSlide - 3].subtitle && (
                  <p className="font-sans text-xs sm:text-sm lg:text-[15px] tracking-[0.3em] text-white/85 uppercase mt-4 sm:mt-5 font-normal">
                    {extraSlides[activeSlide - 3].subtitle}
                  </p>
                )}

                {extraSlides[activeSlide - 3].ctaLabel && (
                  <Link
                    href={extraSlides[activeSlide - 3].ctaHref || "/about"}
                    className="group inline-flex items-center gap-5 mt-8 sm:mt-11 px-7 sm:px-9 py-3.5 sm:py-4 border border-[#C89D4C] bg-black/30 hover:bg-[#C89D4C] text-white hover:text-[#080808] font-sans text-xs sm:text-sm tracking-[0.26em] uppercase font-medium transition-all duration-300"
                  >
                    <span>{extraSlides[activeSlide - 3].ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
          {slideImages.map((_, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={`hero-dot-${idx}`}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Go to hero banner ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${
                  isActive
                    ? "w-9 bg-[#DFB668]"
                    : "w-2.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
