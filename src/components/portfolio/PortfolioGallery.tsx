"use client";

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import {
  DEFAULT_PORTFOLIO_DATA,
  type PortfolioImageItem,
} from "@/lib/portfolio-types";

interface PortfolioGalleryProps {
  categories?: string[];
  items?: PortfolioImageItem[];
}

export default function PortfolioGallery({
  categories = ["All", ...DEFAULT_PORTFOLIO_DATA.categories],
  items = DEFAULT_PORTFOLIO_DATA.items,
}: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(
    null
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (selectedItemIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedItemIndex]);

  const filteredItems = (
    activeCategory === "All"
      ? items
      : items.filter(
          (item) => item.category.toLowerCase() === activeCategory.toLowerCase()
        )
  ).filter(
    (item, idx, arr) => arr.findIndex((other) => other.src === item.src) === idx
  );

  const openLightbox = (index: number) => {
    setSelectedItemIndex(index);
  };

  const closeLightbox = () => {
    setSelectedItemIndex(null);
  };

  const showNext = useCallback(() => {
    if (selectedItemIndex !== null && filteredItems.length > 0) {
      setSelectedItemIndex((prev) => (prev! + 1) % filteredItems.length);
    }
  }, [selectedItemIndex, filteredItems.length]);

  const showPrev = useCallback(() => {
    if (selectedItemIndex !== null && filteredItems.length > 0) {
      setSelectedItemIndex(
        (prev) => (prev! - 1 + filteredItems.length) % filteredItems.length
      );
    }
  }, [selectedItemIndex, filteredItems.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedItemIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItemIndex, showNext, showPrev]);

  const currentLightboxItem =
    selectedItemIndex !== null ? filteredItems[selectedItemIndex] : null;

  return (
    <div className="space-y-12">
      {/* Category Filter Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-4">
        <div className="items-center gap-2 text-gold mr-2 hidden sm:flex">
          <Filter className="w-3.5 h-3.5" />
          <span className="font-sans text-[11px] uppercase tracking-mega">
            Categories:
          </span>
        </div>
        {categories.map((cat) => {
          const isActive = activeCategory.toLowerCase() === cat.toLowerCase();
          return (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedItemIndex(null);
              }}
              className={`px-5 sm:px-6 py-2.5 rounded-full font-sans text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-gold text-obsidian font-semibold shadow-md shadow-gold/20"
                  : "bg-white/5 text-ivory/70 hover:text-ivory hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Large Borderless Gallery Grid (2x2 card style on mobile, 3-col on desktop) */}
      <motion.div
        layout
        className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8"
      >
        <AnimatePresence>
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, delay: (idx % 6) * 0.04 }}
              key={item.id}
              className="relative aspect-square sm:aspect-auto sm:h-[430px] lg:h-[470px] rounded-[14px] sm:rounded-[22px] overflow-hidden group cursor-pointer shadow-2xl bg-obsidian-100"
              onClick={() => openLightbox(idx)}
            >
              <Image
                src={item.src}
                alt={item.title || "Chef Anand Kumar Culinary Creation"}
                fill
                unoptimized
                loading={idx < 6 ? "eager" : "lazy"}
                sizes="(max-width: 1024px) 48vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Full-Screen Lightbox Modal (portaled to document.body so it covers full viewport above header & footer) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {currentLightboxItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-10"
                onClick={closeLightbox}
              >
                {/* Top bar: Counter + Close Button */}
                <div className="fixed top-4 sm:top-6 left-4 sm:left-8 right-4 sm:right-8 flex items-center justify-between pointer-events-none z-[10000]">
                  <span className="pointer-events-auto px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 font-sans text-xs tracking-widest text-ivory/90">
                    {(selectedItemIndex ?? 0) + 1} / {filteredItems.length}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      closeLightbox();
                    }}
                    className="pointer-events-auto p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-gold hover:text-obsidian border border-white/15 text-ivory transition-colors focus:outline-none cursor-pointer"
                    aria-label="Close lightbox"
                  >
                    <X className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </div>

                {/* Previous Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3.5 rounded-full bg-white/10 hover:bg-gold hover:text-obsidian border border-white/15 text-ivory transition-colors z-[10000] cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {/* Next Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3.5 rounded-full bg-white/10 hover:bg-gold hover:text-obsidian border border-white/15 text-ivory transition-colors z-[10000] cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {/* Centered Full Image */}
                <motion.div
                  key={currentLightboxItem.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="relative w-full max-w-5xl flex flex-col items-center justify-center px-10 sm:px-16"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentLightboxItem.src}
                    alt={
                      currentLightboxItem.title ||
                      "Chef Anand Kumar Culinary Creation"
                    }
                    className="max-h-[82vh] max-w-full w-auto h-auto object-contain rounded-2xl border border-gold/25 shadow-[0_25px_80px_rgba(0,0,0,0.85)]"
                  />
                  {currentLightboxItem.title && (
                    <p className="mt-4 font-serif text-sm sm:text-base tracking-wider text-ivory/90 text-center">
                      {currentLightboxItem.title}
                    </p>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
