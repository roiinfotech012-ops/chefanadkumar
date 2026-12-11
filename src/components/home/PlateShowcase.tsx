"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { useInView } from "@/lib/use-in-view";
import {
  DEFAULT_HOMEPAGE_DATA,
  type PlateShowcaseSectionData,
} from "@/lib/homepage-types";

interface PlateShowcaseProps {
  data?: PlateShowcaseSectionData;
}

export default function PlateShowcase({
  data = DEFAULT_HOMEPAGE_DATA.plateShowcase,
}: PlateShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef);
  const slides =
    data.slides.length > 0
      ? data.slides
      : DEFAULT_HOMEPAGE_DATA.plateShowcase.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(Math.max(0, slides.length - 1));

  const handleNext = useCallback(() => {
    setActiveIndex((curr) => {
      setPrevIndex(curr);
      return (curr + 1) % slides.length;
    });
  }, [slides.length]);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      handleNext();
    }, 2500);
    return () => clearInterval(timer);
  }, [handleNext, inView]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-10 overflow-hidden select-none"
      aria-label="Chef Anand Kumar Latest Work Plate Showcase"
    >
      <div
        onClick={handleNext}
        className="relative w-full max-w-[1260px] mx-auto rounded-[24px] sm:rounded-[34px] lg:rounded-[42px] overflow-hidden shadow-[0_24px_65px_rgba(0,0,0,0.13)] ring-1 ring-black/[0.06] bg-[#DFDCD8] cursor-pointer"
      >
        <div className="relative w-full aspect-[1536/780] overflow-hidden bg-[#DFDCD8]">
          <Image
            src={data.backgroundImage || DEFAULT_HOMEPAGE_DATA.plateShowcase.backgroundImage}
            alt="Chef Anand Kumar Latest Work Showcase"
            fill
            loading="lazy"
            unoptimized
            sizes="(max-width: 1280px) 100vw, 1260px"
            className="object-cover"
          />

          <div className="absolute left-[3.2552%] top-[1.2821%] w-[52.0833%] h-[96.1538%] z-20 pointer-events-none">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex % slides.length;
              const isExiting = idx === prevIndex && idx !== activeIndex % slides.length;

              let transformStyle =
                "translate3d(-115%, -18%, 0) rotate(-16deg) scale(0.86)";
              if (isActive) {
                transformStyle =
                  "translate3d(0%, 0%, 0) rotate(0deg) scale(1)";
              } else if (isExiting) {
                transformStyle =
                  "translate3d(-115%, 20%, 0) rotate(14deg) scale(0.86)";
              }

              return (
                <div
                  key={slide.id}
                  style={{
                    transform: transformStyle,
                    opacity: isActive ? 1 : 0,
                    transition:
                      isActive || isExiting
                        ? "transform 780ms cubic-bezier(0.22, 1, 0.36, 1), opacity 620ms ease-out"
                        : "none",
                  }}
                  className="absolute inset-0 w-full h-full will-change-[transform,opacity]"
                >
                  <Image
                    src={slide.plateImage}
                    alt={slide.title}
                    fill
                    loading="lazy"
                    unoptimized
                    sizes="(max-width: 1280px) 52vw, 660px"
                    className="object-contain"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
