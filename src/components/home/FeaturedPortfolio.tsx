"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "@/lib/use-in-view";
import {
  DEFAULT_HOMEPAGE_DATA,
  type CategoryShowcaseItem,
} from "@/lib/homepage-types";

type AnimPhase = "categories" | "pop" | "split";

interface FeaturedPortfolioProps {
  categories?: CategoryShowcaseItem[];
}

export default function FeaturedPortfolio({
  categories = DEFAULT_HOMEPAGE_DATA.featuredCategories,
}: FeaturedPortfolioProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef);
  const items =
    categories.length > 0 ? categories : DEFAULT_HOMEPAGE_DATA.featuredCategories;
  const [activeCat, setActiveCat] = useState(0);
  const [phase, setPhase] = useState<AnimPhase>("categories");

  useEffect(() => {
    if (!inView) return;
    let timeoutId: ReturnType<typeof setTimeout>;

    if (phase === "categories") {
      timeoutId = setTimeout(() => {
        setPhase("pop");
      }, 2200);
    } else if (phase === "pop") {
      timeoutId = setTimeout(() => {
        setPhase("split");
      }, 1050);
    } else if (phase === "split") {
      timeoutId = setTimeout(() => {
        setPhase("categories");
        setActiveCat((prev) => (prev + 1) % items.length);
      }, 3100);
    }

    return () => clearTimeout(timeoutId);
  }, [phase, items.length, inView]);

  const handleCategoryClick = (idx: number) => {
    setActiveCat(idx);
    setPhase("pop");
  };

  const currentCategory = items[activeCat % items.length];

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white pt-12 sm:pt-16 pb-20 sm:pb-28 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1220px] mx-auto">
        <div className="relative min-h-[340px] sm:min-h-[360px]">
          <AnimatePresence mode="wait">
            {phase !== "split" ? (
              <motion.div
                key="categories-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
                className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6"
              >
                {items.map((cat, idx) => {
                  const isPopping = phase === "pop" && activeCat % items.length === idx;
                  const isDimmed = phase === "pop" && activeCat % items.length !== idx;

                  return (
                    <motion.div
                      key={cat.id}
                      onClick={() => handleCategoryClick(idx)}
                      animate={
                        isPopping
                          ? {
                              scale: 1.1,
                              y: -16,
                              zIndex: 30,
                              opacity: 1,
                            }
                          : isDimmed
                          ? {
                              scale: 0.92,
                              y: 4,
                              zIndex: 1,
                              opacity: 0.3,
                            }
                          : {
                              scale: 1,
                              y: 0,
                              zIndex: 10,
                              opacity: 1,
                            }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 22,
                      }}
                      data-cursor="VIEW"
                      className="group cursor-pointer relative"
                    >
                      <div
                        className={`relative w-full aspect-square rounded-[14px] sm:rounded-[18px] overflow-hidden bg-neutral-100 transition-shadow duration-500 ${
                          isPopping
                            ? "shadow-[0_24px_50px_rgba(0,0,0,0.32)] ring-3 ring-[#DCA54C]"
                            : "shadow-[0_8px_22px_rgba(0,0,0,0.16)] group-hover:shadow-[0_14px_30px_rgba(0,0,0,0.22)]"
                        }`}
                      >
                        <Image
                          src={cat.coverSrc}
                          alt={`Chef Anand Kumar — ${cat.title}`}
                          fill
                          loading="lazy"
                          unoptimized
                          sizes="(max-width: 1024px) 46vw, 290px"
                          className={`object-cover transition-transform duration-500 ease-out ${
                            isPopping ? "scale-110" : "group-hover:scale-105"
                          }`}
                        />
                      </div>

                      <h3
                        className={`mt-3 sm:mt-6 text-center font-sans text-[11px] sm:text-[17px] lg:text-[18px] font-medium uppercase ${
                          cat.trackingClass || "tracking-[0.2em]"
                        } transition-colors duration-300 ${
                          isPopping
                            ? "text-[#C59B27] font-semibold"
                            : "text-[#141414] group-hover:text-[#C59B27]"
                        }`}
                      >
                        {cat.title}
                      </h3>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key={`split-grid-${currentCategory.id}`}
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.3 } }}
              >
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
                  {currentCategory.splitImages.map((imgSrc, splitIdx) => {
                    const offsetCols = (activeCat % items.length) - splitIdx;

                    return (
                      <motion.div
                        key={`${currentCategory.id}-split-${splitIdx}`}
                        initial={{
                          x: `${offsetCols * 105}%`,
                          y: -18,
                          scale: 0.72,
                          opacity: 0,
                          rotate: offsetCols * 4,
                        }}
                        animate={{
                          x: "0%",
                          y: 0,
                          scale: 1,
                          opacity: 1,
                          rotate: 0,
                        }}
                        exit={{
                          x: `${offsetCols * 105}%`,
                          y: -10,
                          scale: 0.68,
                          opacity: 0,
                          transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] },
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 190,
                          damping: 21,
                          delay: splitIdx * 0.05,
                        }}
                        className="group relative"
                      >
                        <div className="relative w-full aspect-square rounded-[14px] sm:rounded-[18px] overflow-hidden bg-neutral-100 shadow-[0_14px_34px_rgba(0,0,0,0.20)] ring-2 ring-[#DCA54C]/40">
                          <Image
                            src={imgSrc}
                            alt={`${currentCategory.title} — Dish ${splitIdx + 1}`}
                            fill
                            unoptimized
                            sizes="(max-width: 1024px) 46vw, 290px"
                            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.35, delay: 0.12 }}
                  className="mt-6 flex flex-col items-center justify-center"
                >
                  <h3
                    className={`text-center font-sans text-[15px] sm:text-[17px] lg:text-[18px] font-semibold text-[#141414] uppercase ${
                      currentCategory.trackingClass || "tracking-[0.2em]"
                    }`}
                  >
                    {currentCategory.title}
                  </h3>
                  <div className="h-[2.5px] w-16 bg-[#DCA54C] mt-2 rounded-full" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
